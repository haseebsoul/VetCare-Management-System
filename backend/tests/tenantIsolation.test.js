const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");

const ORGANIZATION_ID = "507f1f77bcf86cd799439011";
const OTHER_ORGANIZATION_ID = "507f1f77bcf86cd799439012";
const RECORD_ID = "507f1f77bcf86cd799439013";

function makeResponse() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

function makeRequest(extra = {}) {
  return {
    organizationId: ORGANIZATION_ID,
    user: { _id: "user-1", role: "owner" },
    params: { id: RECORD_ID, productId: RECORD_ID },
    body: {},
    ...extra
  };
}

// Controllers receive mocked model modules so these tests never need a live
// MongoDB connection and can assert the exact organization filter sent to it.
function loadWithMocks(controllerPath, mocks) {
  const previousModules = [];

  for (const [modulePath, exports] of Object.entries(mocks)) {
    const moduleId = require.resolve(modulePath);
    previousModules.push({
      moduleId,
      previous: require.cache[moduleId]
    });
    require.cache[moduleId] = {
      id: moduleId,
      filename: moduleId,
      loaded: true,
      exports
    };
  }

  const controllerId = require.resolve(controllerPath);
  const previousController = require.cache[controllerId];
  delete require.cache[controllerId];

  try {
    const controller = require(controllerPath);
    return {
      controller,
      restore() {
        delete require.cache[controllerId];
        if (previousController) require.cache[controllerId] = previousController;
        for (const item of previousModules.reverse()) {
          if (item.previous) require.cache[item.moduleId] = item.previous;
          else delete require.cache[item.moduleId];
        }
      }
    };
  } catch (error) {
    for (const item of previousModules.reverse()) {
      if (item.previous) require.cache[item.moduleId] = item.previous;
      else delete require.cache[item.moduleId];
    }
    throw error;
  }
}

test("authentication resolves the organization from the stored user, not the JWT claim", async () => {
  const originalSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = "tenant-isolation-test-secret-at-least-32-characters";

  const user = {
    _id: "user-1",
    organization: ORGANIZATION_ID,
    role: "owner",
    isActive: true,
    password: "temporary-hash"
  };
  const userFilters = [];
  const organizationFilters = [];

  const loaded = loadWithMocks("../middleware/authMiddleware", {
    "../models/User": {
      findById(id) {
        userFilters.push(id);
        return { select: async () => user };
      }
    },
    "../models/Organization": {
      findOne(filter) {
        organizationFilters.push(filter);
        return {
          select: async () => ({
            _id: ORGANIZATION_ID,
            name: "Correct Shop",
            status: "active"
          })
        };
      }
    }
  });

  try {
    const token = jwt.sign(
      { id: "user-1", organizationId: OTHER_ORGANIZATION_ID, role: "owner" },
      process.env.JWT_SECRET,
      { expiresIn: "5m", issuer: "vetcare" }
    );
    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = makeResponse();
    let continued = false;

    await loaded.controller(req, res, () => { continued = true; });

    assert.equal(continued, true);
    assert.deepEqual(userFilters, ["user-1"]);
    assert.deepEqual(organizationFilters, [{
      _id: ORGANIZATION_ID,
      status: "active"
    }]);
    assert.equal(String(req.organizationId), ORGANIZATION_ID);
    assert.equal(req.user.password, undefined);
  } finally {
    loaded.restore();
    if (originalSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = originalSecret;
  }
});

test("product reads, updates and deletes are limited to the authenticated shop", async () => {
  const productFilters = [];
  const batchFilters = [];
  const loaded = loadWithMocks("../controllers/productController", {
    "../models/Product": {
      find(filter) {
        productFilters.push(filter);
        return { sort: async () => [] };
      },
      findOneAndUpdate(filter) {
        productFilters.push(filter);
        return Promise.resolve({ _id: RECORD_ID });
      },
      findOne(filter) {
        productFilters.push(filter);
        return Promise.resolve({ _id: RECORD_ID });
      },
      deleteOne(filter) {
        productFilters.push(filter);
        return Promise.resolve({ deletedCount: 1 });
      }
    },
    "../models/StockBatch": {
      find(filter) {
        batchFilters.push(filter);
        return { select: async () => [] };
      },
      exists(filter) {
        batchFilters.push(filter);
        return Promise.resolve(null);
      }
    }
  });

  try {
    const req = makeRequest();
    await loaded.controller.getProducts(req, makeResponse());
    await loaded.controller.updateProduct(req, makeResponse());
    await loaded.controller.deleteProduct(req, makeResponse());

    assert.deepEqual(productFilters[0], { organization: ORGANIZATION_ID });
    assert.deepEqual(productFilters[1], { _id: RECORD_ID, organization: ORGANIZATION_ID });
    assert.deepEqual(productFilters[2], { _id: RECORD_ID, organization: ORGANIZATION_ID });
    assert.deepEqual(productFilters[3], { _id: RECORD_ID, organization: ORGANIZATION_ID });
    assert.deepEqual(batchFilters[0], { organization: ORGANIZATION_ID });
    assert.deepEqual(batchFilters[1], {
      product: RECORD_ID,
      organization: ORGANIZATION_ID
    });
  } finally {
    loaded.restore();
  }
});

test("supplier reads, updates and deletes are limited to the authenticated shop", async () => {
  const filters = [];
  const loaded = loadWithMocks("../controllers/supplierController", {
    "../models/Supplier": {
      find(filter) {
        filters.push(filter);
        return { sort: async () => [] };
      },
      findOneAndUpdate(filter) {
        filters.push(filter);
        return Promise.resolve({ _id: RECORD_ID });
      },
      findOneAndDelete(filter) {
        filters.push(filter);
        return Promise.resolve({ _id: RECORD_ID });
      }
    }
  });

  try {
    const req = makeRequest();
    await loaded.controller.getSuppliers(req, makeResponse());
    await loaded.controller.updateSupplier(req, makeResponse());
    await loaded.controller.deleteSupplier(req, makeResponse());

    assert.deepEqual(filters, [
      { organization: ORGANIZATION_ID },
      { _id: RECORD_ID, organization: ORGANIZATION_ID },
      { _id: RECORD_ID, organization: ORGANIZATION_ID }
    ]);
  } finally {
    loaded.restore();
  }
});

test("stock batch and history queries are limited to the authenticated shop", async () => {
  const batchFilters = [];
  const transactionFilters = [];
  const populateCalls = [];

  const loaded = loadWithMocks("../controllers/stockController", {
    "../models/Product": {
      findOne(filter) {
        return Promise.resolve(filter.organization === ORGANIZATION_ID ? { _id: RECORD_ID } : null);
      }
    },
    "../models/Supplier": {},
    "../models/StockBatch": {
      find(filter) {
        batchFilters.push(filter);
        return {
          populate(options) {
            populateCalls.push(options);
            return this;
          },
          sort: async () => []
        };
      }
    },
    "../models/StockTransaction": {
      find(filter) {
        transactionFilters.push(filter);
        return {
          populate(options) {
            populateCalls.push(options);
            return this;
          },
          sort() {
            return this;
          },
          limit: async () => []
        };
      }
    }
  });

  try {
    const req = makeRequest();
    await loaded.controller.getStockBatches(req, makeResponse());
    await loaded.controller.getProductBatches(req, makeResponse());
    await loaded.controller.getStockHistory(req, makeResponse());

    assert.deepEqual(batchFilters[0], { organization: ORGANIZATION_ID });
    assert.deepEqual(batchFilters[1], {
      product: RECORD_ID,
      organization: ORGANIZATION_ID
    });
    assert.deepEqual(transactionFilters[0], { organization: ORGANIZATION_ID });
    assert.ok(populateCalls.some(call =>
      call.path === "product" && call.match?.organization === ORGANIZATION_ID
    ));
    assert.ok(populateCalls.some(call =>
      call.path === "supplier" && call.match?.organization === ORGANIZATION_ID
    ));
    assert.ok(populateCalls.some(call =>
      call.path === "batch" && call.match?.organization === ORGANIZATION_ID
    ));
  } finally {
    loaded.restore();
  }
});

test("sales listing is limited to the authenticated shop", async () => {
  const filters = [];
  const loaded = loadWithMocks("../controllers/salesController", {
    "../models/Product": {},
    "../models/StockBatch": {},
    "../models/StockTransaction": {},
    "../models/Sale": {
      find(filter) {
        filters.push(filter);
        return {
          sort() {
            return this;
          },
          limit: async () => []
        };
      }
    }
  });

  try {
    await loaded.controller.getSales(makeRequest(), makeResponse());
    assert.deepEqual(filters, [{ organization: ORGANIZATION_ID }]);
  } finally {
    loaded.restore();
  }
});
