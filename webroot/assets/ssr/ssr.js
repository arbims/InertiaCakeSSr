import { jsxs, jsx } from "react/jsx-runtime";
import { usePage, router, Link, createInertiaApp } from "@inertiajs/react";
import { useState } from "react";
import { renderToString } from "react-dom/server";
function About({ data }) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { children: data.title }),
    /* @__PURE__ */ jsx("p", { children: data.description })
  ] });
}
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: About
}, Symbol.toStringTag, { value: "Module" }));
function Contact({ contact: data }) {
  let page = usePage();
  let props = page.props;
  const { flash, _csrfToken } = props;
  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({
    name: data.name || "",
    email: data.email || "",
    message: data.message || ""
  });
  const SendContact = (e) => {
    e.preventDefault();
    router.post("/contact", form, {
      headers: { "X-CSRF-Token": _csrfToken },
      onStart: () => {
        setProcessing(true);
      },
      onSuccess: () => {
        setForm({
          name: "",
          email: "",
          message: ""
        });
      },
      onFinish: () => {
        setProcessing(false);
      }
    });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  return /* @__PURE__ */ jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsxs("form", { className: "max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md", onSubmit: SendContact, method: "POST", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold mb-6 text-gray-800", children: "Contact Us" }),
    /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsx("label", { className: "block text-gray-700 font-medium mb-2", htmlFor: "name", children: "Name" }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          id: "name",
          name: "name",
          value: form.name,
          onChange: handleChange,
          className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsx("label", { className: "block text-gray-700 font-medium mb-2", htmlFor: "email", children: "Email" }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "email",
          id: "email",
          name: "email",
          value: form.email,
          onChange: handleChange,
          className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsx("label", { className: "block text-gray-700 font-medium mb-2", htmlFor: "message", children: "Message" }),
      /* @__PURE__ */ jsx(
        "textarea",
        {
          id: "message",
          rows: 4,
          name: "message",
          value: form.message,
          onChange: handleChange,
          className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        }
      )
    ] }),
    /* @__PURE__ */ jsx("button", { type: "submit", className: "w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors", children: "Send Message" })
  ] }) });
}
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Contact
}, Symbol.toStringTag, { value: "Module" }));
function Index$1({ data }) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { children: data.title }),
    /* @__PURE__ */ jsx("p", { children: data.description })
  ] });
}
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$1
}, Symbol.toStringTag, { value: "Module" }));
function Test({ data }) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { children: data.title }),
    /* @__PURE__ */ jsx("p", { children: data.description })
  ] });
}
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Test
}, Symbol.toStringTag, { value: "Module" }));
function Pagination({ paging, url, search = "" }) {
  const pages = Array.from({ length: paging.pageCount }, (_, i) => i + 1);
  const baseClass = "mb-1 mr-1 px-4 py-3 focus:text-indigo-500 text-sm leading-4 border focus:border-indigo-500 rounded transition-colors";
  const activeOrDisabledClass = "text-gray-400 pointer-events-none bg-gray-50";
  const enabledClass = "hover:bg-white text-gray-700";
  return /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap", children: [
    /* @__PURE__ */ jsx(
      Link,
      {
        preserveScroll: true,
        href: `${url}=${paging.currentPage - 1}${search}`,
        className: `${baseClass} px-1 ${!paging.hasPrevPage ? activeOrDisabledClass : enabledClass}`,
        dangerouslySetInnerHTML: { __html: "&laquo; Prev" }
      }
    ),
    pages.map((i) => /* @__PURE__ */ jsx(
      Link,
      {
        preserveScroll: true,
        href: `${url}=${i}${search}`,
        className: `${baseClass} ${paging.currentPage === i ? activeOrDisabledClass : enabledClass}`,
        children: i
      },
      i
    )),
    /* @__PURE__ */ jsx(
      Link,
      {
        preserveScroll: true,
        href: `${url}=${paging.currentPage + 1}${search}`,
        className: `${baseClass} px-1 ${!paging.hasNextPage ? activeOrDisabledClass : enabledClass}`,
        dangerouslySetInnerHTML: { __html: "Next &raquo;" }
      }
    )
  ] });
}
function Index({ posts }) {
  return /* @__PURE__ */ jsxs("div", { className: "py-8", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold mb-6 text-gray-800", children: "Posts List" }),
    /* @__PURE__ */ jsx("ul", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: posts.data.map((post) => /* @__PURE__ */ jsxs("li", { className: "bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: post.img ? post.img : `https://picsum.photos/seed/${post.id}/400/250`,
          alt: post.title,
          className: "w-full h-48 object-cover"
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "p-5 flex flex-col flex-grow", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold text-gray-900 mb-2", children: post.title }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 mb-4 line-clamp-3 flex-grow", children: post.body || "No description available..." }),
        /* @__PURE__ */ jsx("div", { className: "mt-auto", children: /* @__PURE__ */ jsx(
          Link,
          {
            href: `/posts/${post.id}`,
            className: "inline-block w-full text-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium",
            children: "Read More"
          }
        ) })
      ] })
    ] }, post.id)) }),
    /* @__PURE__ */ jsx(Pagination, { paging: posts.paging, url: "/posts?page" })
  ] });
}
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index
}, Symbol.toStringTag, { value: "Module" }));
function Show({ post }) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold mb-6 text-gray-800", children: "Post Details" }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: post.img ? post.img : `https://picsum.photos/seed/${post.id}/800/400`,
          alt: post.title,
          className: "h-64 w-full object-cover"
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold text-gray-900 mb-4", children: post.title }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-700 whitespace-pre-line", children: post.body || "No description available..." })
      ] })
    ] })
  ] });
}
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Show
}, Symbol.toStringTag, { value: "Module" }));
const ssr = async (page) => {
  var _a, _b, _c;
  try {
    const result = await createInertiaApp({
      page,
      render: renderToString,
      resolve: (name) => {
        const pages = /* @__PURE__ */ Object.assign({ "./Pages/Home/About.jsx": __vite_glob_0_0, "./Pages/Home/Contact.jsx": __vite_glob_0_1, "./Pages/Home/Index.jsx": __vite_glob_0_2, "./Pages/Home/Test.jsx": __vite_glob_0_3, "./Pages/Posts/Index.jsx": __vite_glob_0_4, "./Pages/Posts/Show.jsx": __vite_glob_0_5 });
        const pagePath = `./Pages/${name}.jsx`;
        const availablePaths = Object.keys(pages);
        console.log("🔍 Résolution SSR:", {
          name,
          pagePath,
          availablePages: availablePaths
        });
        let pageModule = pages[pagePath];
        if (!pageModule) {
          const fileName = name.split("/").pop();
          const matchingPath = availablePaths.find(
            (path) => path.endsWith(`/${fileName}.jsx`) || path === `./Pages/${name}.jsx` || path.includes(`/${name}.jsx`)
          );
          if (matchingPath) {
            console.log(`✅ Page trouvée avec chemin alternatif: ${matchingPath} (recherché: ${pagePath})`);
            pageModule = pages[matchingPath];
          }
        }
        if (!pageModule) {
          console.error("❌ Page non trouvée:", {
            recherché: pagePath,
            nom: name,
            pagesDisponibles: availablePaths
          });
          throw new Error(`Page non trouvée: ${pagePath}. Pages disponibles: ${availablePaths.join(", ")}`);
        }
        const component = pageModule.default || pageModule;
        if (!component) {
          throw new Error(`Le module ${pagePath} n'exporte pas de composant par défaut`);
        }
        return component;
      },
      setup({ App, props }) {
        return /* @__PURE__ */ jsx(App, { ...props });
      }
    });
    console.log("SSR Result:", {
      hasHead: !!result.head,
      headLength: ((_a = result.head) == null ? void 0 : _a.length) || 0,
      hasBody: !!result.body,
      bodyLength: ((_b = result.body) == null ? void 0 : _b.length) || 0,
      bodyPreview: ((_c = result.body) == null ? void 0 : _c.substring(0, 100)) || "vide"
    });
    return result;
  } catch (error) {
    console.error("Erreur SSR:", error);
    throw error;
  }
};
export {
  ssr as default
};
