import {
  require_userStore
} from "/build/_shared/chunk-M4ZLZ2TH.js";
import {
  Link,
  useLoaderData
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

// app/routes/users.$id.jsx
var import_userStore = __toESM(require_userStore(), 1);
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, '"app\\\\routes\\\\users.$id.jsx"' + id);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
var prevRefreshReg;
var prevRefreshSig;
var _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app\\routes\\users.$id.jsx"
  );
  import.meta.hot.lastModified = "1768839904538.2417";
}
function UserDetails() {
  _s();
  const user = useLoaderData();
  if (!user)
    return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "User not found" }, void 0, false, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 32,
      columnNumber: 21
    }, this);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
    marginTop: "20px",
    border: "1px solid #000",
    padding: "10px"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { children: "User Details" }, void 0, false, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 38,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Name:" }, void 0, false, {
        fileName: "app/routes/users.$id.jsx",
        lineNumber: 40,
        columnNumber: 9
      }, this),
      " ",
      user.name
    ] }, void 0, true, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 39,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Age:" }, void 0, false, {
        fileName: "app/routes/users.$id.jsx",
        lineNumber: 43,
        columnNumber: 9
      }, this),
      " ",
      user.age
    ] }, void 0, true, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 42,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Mobile:" }, void 0, false, {
        fileName: "app/routes/users.$id.jsx",
        lineNumber: 46,
        columnNumber: 9
      }, this),
      " ",
      user.mobile
    ] }, void 0, true, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 45,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "Address:" }, void 0, false, {
        fileName: "app/routes/users.$id.jsx",
        lineNumber: 49,
        columnNumber: 9
      }, this),
      " ",
      user.address
    ] }, void 0, true, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 48,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: "ID:" }, void 0, false, {
        fileName: "app/routes/users.$id.jsx",
        lineNumber: 52,
        columnNumber: 9
      }, this),
      " ",
      user.id
    ] }, void 0, true, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 51,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/users", children: "Back" }, void 0, false, {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 55,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/users.$id.jsx",
    lineNumber: 33,
    columnNumber: 10
  }, this);
}
_s(UserDetails, "bH1LW0VjtDD5/q6YH82IbqfBSnU=", false, function() {
  return [useLoaderData];
});
_c = UserDetails;
var _c;
$RefreshReg$(_c, "UserDetails");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export {
  UserDetails as default
};
//# sourceMappingURL=/build/routes/users.$id-4FBFRQN6.js.map
