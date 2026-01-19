var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// node_modules/@remix-run/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = {};
__export(entry_server_node_exports, {
  default: () => handleRequest
});
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@remix-run/node";
import { RemixServer } from "@remix-run/react";
import * as isbotModule from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { jsxDEV } from "react/jsx-dev-runtime";
var ABORT_DELAY = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, remixContext, loadContext) {
  return isBotRequest(request.headers.get("user-agent")) || remixContext.isSpaMode ? handleBotRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  ) : handleBrowserRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  );
}
function isBotRequest(userAgent) {
  return userAgent ? "isbot" in isbotModule && typeof isbotModule.isbot == "function" ? isbotModule.isbot(userAgent) : "default" in isbotModule && typeof isbotModule.default == "function" ? isbotModule.default(userAgent) : !1 : !1;
}
function handleBotRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = !1, { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsxDEV(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        },
        void 0,
        !1,
        {
          fileName: "node_modules/@remix-run/dev/dist/config/defaults/entry.server.node.tsx",
          lineNumber: 66,
          columnNumber: 7
        },
        this
      ),
      {
        onAllReady() {
          shellRendered = !0;
          let body = new PassThrough(), stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html"), resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          ), pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500, shellRendered && console.error(error);
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}
function handleBrowserRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = !1, { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsxDEV(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        },
        void 0,
        !1,
        {
          fileName: "node_modules/@remix-run/dev/dist/config/defaults/entry.server.node.tsx",
          lineNumber: 116,
          columnNumber: 7
        },
        this
      ),
      {
        onShellReady() {
          shellRendered = !0;
          let body = new PassThrough(), stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html"), resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          ), pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500, shellRendered && console.error(error);
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}

// app/root.jsx
var root_exports = {};
__export(root_exports, {
  default: () => App
});
import { Links, Outlet } from "@remix-run/react";
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
function App() {
  return /* @__PURE__ */ jsxDEV2("html", { children: [
    /* @__PURE__ */ jsxDEV2("head", { children: [
      /* @__PURE__ */ jsxDEV2("title", { children: "Remix Project" }, void 0, !1, {
        fileName: "app/root.jsx",
        lineNumber: 7,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV2(Links, {}, void 0, !1, {
        fileName: "app/root.jsx",
        lineNumber: 8,
        columnNumber: 9
      }, this)
    ] }, void 0, !0, {
      fileName: "app/root.jsx",
      lineNumber: 6,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV2("body", { children: [
      /* @__PURE__ */ jsxDEV2("h1", { children: "Remix Project" }, void 0, !1, {
        fileName: "app/root.jsx",
        lineNumber: 11,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV2(Outlet, {}, void 0, !1, {
        fileName: "app/root.jsx",
        lineNumber: 12,
        columnNumber: 9
      }, this)
    ] }, void 0, !0, {
      fileName: "app/root.jsx",
      lineNumber: 10,
      columnNumber: 7
    }, this)
  ] }, void 0, !0, {
    fileName: "app/root.jsx",
    lineNumber: 5,
    columnNumber: 5
  }, this);
}

// app/routes/users.$id.jsx
var users_id_exports = {};
__export(users_id_exports, {
  default: () => UserDetails,
  loader: () => loader
});
import { useLoaderData, Link } from "@remix-run/react";

// app/utils/userStore.server.js
globalThis.__users__ || (globalThis.__users__ = []);
var users = globalThis.__users__;

// app/routes/users.$id.jsx
import { jsxDEV as jsxDEV3 } from "react/jsx-dev-runtime";
var loader = async ({ params }) => users.find((u) => u.id === params.id) || null;
function UserDetails() {
  let user = useLoaderData();
  return user ? /* @__PURE__ */ jsxDEV3(
    "div",
    {
      style: { marginTop: "20px", border: "1px solid #000", padding: "10px" },
      children: [
        /* @__PURE__ */ jsxDEV3("h2", { children: "User Details" }, void 0, !1, {
          fileName: "app/routes/users.$id.jsx",
          lineNumber: 17,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV3("p", { children: [
          /* @__PURE__ */ jsxDEV3("b", { children: "Name:" }, void 0, !1, {
            fileName: "app/routes/users.$id.jsx",
            lineNumber: 19,
            columnNumber: 9
          }, this),
          " ",
          user.name
        ] }, void 0, !0, {
          fileName: "app/routes/users.$id.jsx",
          lineNumber: 18,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV3("p", { children: [
          /* @__PURE__ */ jsxDEV3("b", { children: "Age:" }, void 0, !1, {
            fileName: "app/routes/users.$id.jsx",
            lineNumber: 22,
            columnNumber: 9
          }, this),
          " ",
          user.age
        ] }, void 0, !0, {
          fileName: "app/routes/users.$id.jsx",
          lineNumber: 21,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV3("p", { children: [
          /* @__PURE__ */ jsxDEV3("b", { children: "Mobile:" }, void 0, !1, {
            fileName: "app/routes/users.$id.jsx",
            lineNumber: 25,
            columnNumber: 9
          }, this),
          " ",
          user.mobile
        ] }, void 0, !0, {
          fileName: "app/routes/users.$id.jsx",
          lineNumber: 24,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV3("p", { children: [
          /* @__PURE__ */ jsxDEV3("b", { children: "Address:" }, void 0, !1, {
            fileName: "app/routes/users.$id.jsx",
            lineNumber: 28,
            columnNumber: 9
          }, this),
          " ",
          user.address
        ] }, void 0, !0, {
          fileName: "app/routes/users.$id.jsx",
          lineNumber: 27,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV3("p", { children: [
          /* @__PURE__ */ jsxDEV3("b", { children: "ID:" }, void 0, !1, {
            fileName: "app/routes/users.$id.jsx",
            lineNumber: 31,
            columnNumber: 9
          }, this),
          " ",
          user.id
        ] }, void 0, !0, {
          fileName: "app/routes/users.$id.jsx",
          lineNumber: 30,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV3(Link, { to: "/users", children: "Back" }, void 0, !1, {
          fileName: "app/routes/users.$id.jsx",
          lineNumber: 34,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    !0,
    {
      fileName: "app/routes/users.$id.jsx",
      lineNumber: 14,
      columnNumber: 5
    },
    this
  ) : /* @__PURE__ */ jsxDEV3("p", { children: "User not found" }, void 0, !1, {
    fileName: "app/routes/users.$id.jsx",
    lineNumber: 11,
    columnNumber: 21
  }, this);
}

// app/routes/_index.jsx
var index_exports = {};
__export(index_exports, {
  action: () => action,
  default: () => Index
});
import { Form, redirect } from "@remix-run/react";
import { jsxDEV as jsxDEV4 } from "react/jsx-dev-runtime";
var action = async ({ request }) => {
  let formData = await request.formData();
  return users.push({
    id: crypto.randomUUID(),
    // ✅ REAL unique ID
    name: formData.get("name"),
    age: formData.get("age"),
    mobile: formData.get("mobile"),
    address: formData.get("address")
  }), redirect("/users");
};
function Index() {
  return /* @__PURE__ */ jsxDEV4(Form, { method: "post", children: [
    /* @__PURE__ */ jsxDEV4("h2", { children: "User Form" }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 21,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("input", { name: "name", placeholder: "Name", required: !0 }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 23,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 24,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 25,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("input", { name: "age", placeholder: "Age", required: !0 }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 27,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 28,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 29,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("input", { name: "mobile", placeholder: "Mobile", required: !0 }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 31,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 32,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 33,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("input", { name: "address", placeholder: "Address", required: !0 }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 35,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 36,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("br", {}, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 37,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV4("button", { type: "submit", children: "Submit" }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 39,
      columnNumber: 7
    }, this)
  ] }, void 0, !0, {
    fileName: "app/routes/_index.jsx",
    lineNumber: 20,
    columnNumber: 5
  }, this);
}

// app/routes/users.jsx
var users_exports = {};
__export(users_exports, {
  default: () => Users,
  loader: () => loader2
});
import {
  useLoaderData as useLoaderData2,
  Link as Link2,
  Outlet as Outlet2,
  Form as Form2,
  useSearchParams
} from "@remix-run/react";
import { Fragment, jsxDEV as jsxDEV5 } from "react/jsx-dev-runtime";
var loader2 = async ({ request }) => {
  let search = new URL(request.url).searchParams.get("search"), foundUser = null;
  return search && (foundUser = users.find(
    (u) => u.id === search || u.name.toLowerCase() === search.toLowerCase()
  )), {
    users,
    foundUser
  };
};
function Users() {
  let { users: users2, foundUser } = useLoaderData2(), [searchParams] = useSearchParams();
  return /* @__PURE__ */ jsxDEV5("div", { children: [
    /* @__PURE__ */ jsxDEV5("h2", { children: "User List" }, void 0, !1, {
      fileName: "app/routes/users.jsx",
      lineNumber: 34,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV5(Form2, { method: "get", children: [
      /* @__PURE__ */ jsxDEV5(
        "input",
        {
          name: "search",
          placeholder: "Enter Name or Unique ID",
          defaultValue: searchParams.get("search") || ""
        },
        void 0,
        !1,
        {
          fileName: "app/routes/users.jsx",
          lineNumber: 38,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV5("button", { type: "submit", children: "Show User" }, void 0, !1, {
        fileName: "app/routes/users.jsx",
        lineNumber: 43,
        columnNumber: 9
      }, this)
    ] }, void 0, !0, {
      fileName: "app/routes/users.jsx",
      lineNumber: 37,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV5("br", {}, void 0, !1, {
      fileName: "app/routes/users.jsx",
      lineNumber: 46,
      columnNumber: 7
    }, this),
    searchParams.get("search") && /* @__PURE__ */ jsxDEV5("div", { style: { border: "1px solid black", padding: "10px" }, children: [
      /* @__PURE__ */ jsxDEV5("h3", { children: "Search Result" }, void 0, !1, {
        fileName: "app/routes/users.jsx",
        lineNumber: 51,
        columnNumber: 11
      }, this),
      foundUser ? /* @__PURE__ */ jsxDEV5(Fragment, { children: [
        /* @__PURE__ */ jsxDEV5("p", { children: [
          /* @__PURE__ */ jsxDEV5("b", { children: "Name:" }, void 0, !1, {
            fileName: "app/routes/users.jsx",
            lineNumber: 56,
            columnNumber: 17
          }, this),
          " ",
          foundUser.name
        ] }, void 0, !0, {
          fileName: "app/routes/users.jsx",
          lineNumber: 55,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV5("p", { children: [
          /* @__PURE__ */ jsxDEV5("b", { children: "Age:" }, void 0, !1, {
            fileName: "app/routes/users.jsx",
            lineNumber: 59,
            columnNumber: 17
          }, this),
          " ",
          foundUser.age
        ] }, void 0, !0, {
          fileName: "app/routes/users.jsx",
          lineNumber: 58,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV5("p", { children: [
          /* @__PURE__ */ jsxDEV5("b", { children: "Mobile:" }, void 0, !1, {
            fileName: "app/routes/users.jsx",
            lineNumber: 62,
            columnNumber: 17
          }, this),
          " ",
          foundUser.mobile
        ] }, void 0, !0, {
          fileName: "app/routes/users.jsx",
          lineNumber: 61,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV5("p", { children: [
          /* @__PURE__ */ jsxDEV5("b", { children: "Address:" }, void 0, !1, {
            fileName: "app/routes/users.jsx",
            lineNumber: 65,
            columnNumber: 17
          }, this),
          " ",
          foundUser.address
        ] }, void 0, !0, {
          fileName: "app/routes/users.jsx",
          lineNumber: 64,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV5("p", { children: [
          /* @__PURE__ */ jsxDEV5("b", { children: "ID:" }, void 0, !1, {
            fileName: "app/routes/users.jsx",
            lineNumber: 68,
            columnNumber: 17
          }, this),
          " ",
          foundUser.id
        ] }, void 0, !0, {
          fileName: "app/routes/users.jsx",
          lineNumber: 67,
          columnNumber: 15
        }, this)
      ] }, void 0, !0, {
        fileName: "app/routes/users.jsx",
        lineNumber: 54,
        columnNumber: 13
      }, this) : /* @__PURE__ */ jsxDEV5("p", { children: "User not found" }, void 0, !1, {
        fileName: "app/routes/users.jsx",
        lineNumber: 72,
        columnNumber: 13
      }, this)
    ] }, void 0, !0, {
      fileName: "app/routes/users.jsx",
      lineNumber: 50,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV5("hr", {}, void 0, !1, {
      fileName: "app/routes/users.jsx",
      lineNumber: 77,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV5("table", { border: "1", cellPadding: "10", children: [
      /* @__PURE__ */ jsxDEV5("thead", { children: /* @__PURE__ */ jsxDEV5("tr", { children: [
        /* @__PURE__ */ jsxDEV5("th", { children: "Name" }, void 0, !1, {
          fileName: "app/routes/users.jsx",
          lineNumber: 83,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV5("th", { children: "Unique ID" }, void 0, !1, {
          fileName: "app/routes/users.jsx",
          lineNumber: 84,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV5("th", { children: "Action" }, void 0, !1, {
          fileName: "app/routes/users.jsx",
          lineNumber: 85,
          columnNumber: 13
        }, this)
      ] }, void 0, !0, {
        fileName: "app/routes/users.jsx",
        lineNumber: 82,
        columnNumber: 11
      }, this) }, void 0, !1, {
        fileName: "app/routes/users.jsx",
        lineNumber: 81,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV5("tbody", { children: users2.map((u) => /* @__PURE__ */ jsxDEV5("tr", { children: [
        /* @__PURE__ */ jsxDEV5("td", { children: u.name }, void 0, !1, {
          fileName: "app/routes/users.jsx",
          lineNumber: 92,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV5("td", { children: u.id }, void 0, !1, {
          fileName: "app/routes/users.jsx",
          lineNumber: 93,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV5("td", { children: /* @__PURE__ */ jsxDEV5(Link2, { to: `/users/${u.id}`, children: "Show" }, void 0, !1, {
          fileName: "app/routes/users.jsx",
          lineNumber: 95,
          columnNumber: 17
        }, this) }, void 0, !1, {
          fileName: "app/routes/users.jsx",
          lineNumber: 94,
          columnNumber: 15
        }, this)
      ] }, u.id, !0, {
        fileName: "app/routes/users.jsx",
        lineNumber: 91,
        columnNumber: 13
      }, this)) }, void 0, !1, {
        fileName: "app/routes/users.jsx",
        lineNumber: 89,
        columnNumber: 9
      }, this)
    ] }, void 0, !0, {
      fileName: "app/routes/users.jsx",
      lineNumber: 80,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV5(Outlet2, {}, void 0, !1, {
      fileName: "app/routes/users.jsx",
      lineNumber: 103,
      columnNumber: 7
    }, this)
  ] }, void 0, !0, {
    fileName: "app/routes/users.jsx",
    lineNumber: 33,
    columnNumber: 5
  }, this);
}

// server-assets-manifest:@remix-run/dev/assets-manifest
var assets_manifest_default = { entry: { module: "/build/entry.client-QKLK6AWD.js", imports: ["/build/_shared/chunk-O4BRYNJ4.js", "/build/_shared/chunk-FNBGAL6Y.js", "/build/_shared/chunk-GYJNNKYL.js", "/build/_shared/chunk-UWV35TSL.js", "/build/_shared/chunk-XGOTYLZ5.js", "/build/_shared/chunk-U4FRFQSK.js", "/build/_shared/chunk-7M6SC7J5.js", "/build/_shared/chunk-PNG5AS42.js"] }, routes: { root: { id: "root", parentId: void 0, path: "", index: void 0, caseSensitive: void 0, module: "/build/root-DKILCKMV.js", imports: void 0, hasAction: !1, hasLoader: !1, hasClientAction: !1, hasClientLoader: !1, hasErrorBoundary: !1 }, "routes/_index": { id: "routes/_index", parentId: "root", path: void 0, index: !0, caseSensitive: void 0, module: "/build/routes/_index-ELJO3SE2.js", imports: ["/build/_shared/chunk-M4ZLZ2TH.js"], hasAction: !0, hasLoader: !1, hasClientAction: !1, hasClientLoader: !1, hasErrorBoundary: !1 }, "routes/users": { id: "routes/users", parentId: "root", path: "users", index: void 0, caseSensitive: void 0, module: "/build/routes/users-AP4B2AJR.js", imports: ["/build/_shared/chunk-M4ZLZ2TH.js"], hasAction: !1, hasLoader: !0, hasClientAction: !1, hasClientLoader: !1, hasErrorBoundary: !1 }, "routes/users.$id": { id: "routes/users.$id", parentId: "routes/users", path: ":id", index: void 0, caseSensitive: void 0, module: "/build/routes/users.$id-4FBFRQN6.js", imports: void 0, hasAction: !1, hasLoader: !0, hasClientAction: !1, hasClientLoader: !1, hasErrorBoundary: !1 } }, version: "425b195d", hmr: { runtime: "/build/_shared\\chunk-GYJNNKYL.js", timestamp: 1768840199810 }, url: "/build/manifest-425B195D.js" };

// server-entry-module:@remix-run/dev/server-build
var mode = "development", assetsBuildDirectory = "public\\build", future = { v3_fetcherPersist: !1, v3_relativeSplatPath: !1, v3_throwAbortReason: !1, v3_routeConfig: !1, v3_singleFetch: !1, v3_lazyRouteDiscovery: !1, unstable_optimizeDeps: !1 }, publicPath = "/build/", entry = { module: entry_server_node_exports }, routes = {
  root: {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: root_exports
  },
  "routes/users.$id": {
    id: "routes/users.$id",
    parentId: "routes/users",
    path: ":id",
    index: void 0,
    caseSensitive: void 0,
    module: users_id_exports
  },
  "routes/_index": {
    id: "routes/_index",
    parentId: "root",
    path: void 0,
    index: !0,
    caseSensitive: void 0,
    module: index_exports
  },
  "routes/users": {
    id: "routes/users",
    parentId: "root",
    path: "users",
    index: void 0,
    caseSensitive: void 0,
    module: users_exports
  }
};
export {
  assets_manifest_default as assets,
  assetsBuildDirectory,
  entry,
  future,
  mode,
  publicPath,
  routes
};
//# sourceMappingURL=index.js.map
