import {
  require_userStore
} from "/build/_shared/chunk-M4ZLZ2TH.js";
import {
  Form,
  Link,
  Outlet,
  useLoaderData,
  useSearchParams
} from "/build/_shared/chunk-FNBGAL6Y.js";
import {
  createHotContext
} from "/build/_shared/chunk-GYJNNKYL.js";
import "/build/_shared/chunk-UWV35TSL.js";
import {
  require_jsx_dev_runtime
} from "/build/_shared/chunk-XGOTYLZ5.js";
import "/build/_shared/chunk-U4FRFQSK.js";
import "/build/_shared/chunk-7M6SC7J5.js";
import {
  __toESM
} from "/build/_shared/chunk-PNG5AS42.js";

// app/routes/users.jsx
var import_userStore = __toESM(require_userStore(), 1);
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, '"app\\\\routes\\\\users.jsx"' + id);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
var prevRefreshReg;
var prevRefreshSig;
var _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app\\routes\\users.jsx"
  );
  import.meta.hot.lastModified = "1768840167040.8845";
}
function Users() {
  _s();
  const {
    users: users2,
    foundUser
  } = useLoaderData();
  const [searchParams] = useSearchParams();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { children: "User List" }, void 0, false, {
      fileName: "app/routes/users.jsx",
      lineNumber: 46,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "get", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { name: "search", placeholder: "Enter Name or Unique ID", defaultValue: searchParams.get("search") || "" }, void 0, false, {
        fileName: "app/routes/users.jsx",
        lineNumber: 50,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "submit", children: "Show User" }, void 0, false, {
        fileName: "app/routes/users.jsx",
        lineNumber: 51,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/users.jsx",
      lineNumber: 49,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("br", {}, void 0, false, {
      fileName: "app/routes/users.jsx",
      lineNumber: 54,
      columnNumber: 7
    }, this),
    searchParams.get("search") && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
      border: "1px solid black",
      padding: "10px"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", { children: "Search Result" }, void 0, false, {
        fileName: "app/routes/users.jsx",
        lineNumber: 61,
        columnNumber: 11
      }, this),
      foundUser ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Name:" }, void 0, false, {
            fileName: "app/routes/users.jsx",
            lineNumber: 65,
            columnNumber: 17
          }, this),
          " ",
          foundUser.name
        ] }, void 0, true, {
          fileName: "app/routes/users.jsx",
          lineNumber: 64,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Age:" }, void 0, false, {
            fileName: "app/routes/users.jsx",
            lineNumber: 68,
            columnNumber: 17
          }, this),
          " ",
          foundUser.age
        ] }, void 0, true, {
          fileName: "app/routes/users.jsx",
          lineNumber: 67,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Mobile:" }, void 0, false, {
            fileName: "app/routes/users.jsx",
            lineNumber: 71,
            columnNumber: 17
          }, this),
          " ",
          foundUser.mobile
        ] }, void 0, true, {
          fileName: "app/routes/users.jsx",
          lineNumber: 70,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Address:" }, void 0, false, {
            fileName: "app/routes/users.jsx",
            lineNumber: 74,
            columnNumber: 17
          }, this),
          " ",
          foundUser.address
        ] }, void 0, true, {
          fileName: "app/routes/users.jsx",
          lineNumber: 73,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "ID:" }, void 0, false, {
            fileName: "app/routes/users.jsx",
            lineNumber: 77,
            columnNumber: 17
          }, this),
          " ",
          foundUser.id
        ] }, void 0, true, {
          fileName: "app/routes/users.jsx",
          lineNumber: 76,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/users.jsx",
        lineNumber: 63,
        columnNumber: 24
      }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "User not found" }, void 0, false, {
        fileName: "app/routes/users.jsx",
        lineNumber: 79,
        columnNumber: 19
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/users.jsx",
      lineNumber: 57,
      columnNumber: 38
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("hr", {}, void 0, false, {
      fileName: "app/routes/users.jsx",
      lineNumber: 82,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("table", { border: "1", cellPadding: "10", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("thead", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", { children: "Name" }, void 0, false, {
          fileName: "app/routes/users.jsx",
          lineNumber: 88,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", { children: "Unique ID" }, void 0, false, {
          fileName: "app/routes/users.jsx",
          lineNumber: 89,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", { children: "Action" }, void 0, false, {
          fileName: "app/routes/users.jsx",
          lineNumber: 90,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/users.jsx",
        lineNumber: 87,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "app/routes/users.jsx",
        lineNumber: 86,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tbody", { children: users2.map((u) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", { children: u.name }, void 0, false, {
          fileName: "app/routes/users.jsx",
          lineNumber: 96,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", { children: u.id }, void 0, false, {
          fileName: "app/routes/users.jsx",
          lineNumber: 97,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: `/users/${u.id}`, children: "Show" }, void 0, false, {
          fileName: "app/routes/users.jsx",
          lineNumber: 99,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "app/routes/users.jsx",
          lineNumber: 98,
          columnNumber: 15
        }, this)
      ] }, u.id, true, {
        fileName: "app/routes/users.jsx",
        lineNumber: 95,
        columnNumber: 27
      }, this)) }, void 0, false, {
        fileName: "app/routes/users.jsx",
        lineNumber: 94,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/users.jsx",
      lineNumber: 85,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Outlet, {}, void 0, false, {
      fileName: "app/routes/users.jsx",
      lineNumber: 106,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/users.jsx",
    lineNumber: 45,
    columnNumber: 10
  }, this);
}
_s(Users, "0ImbRA334TTE34E5F9qpEvpvoOw=", false, function() {
  return [useLoaderData, useSearchParams];
});
_c = Users;
var _c;
$RefreshReg$(_c, "Users");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export {
  Users as default
};
//# sourceMappingURL=/build/routes/users-AP4B2AJR.js.map
