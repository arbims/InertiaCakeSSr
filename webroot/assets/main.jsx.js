import { jsxs, jsx } from "react/jsx-runtime";
import { usePage, router, Link, Head, createInertiaApp } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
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
const app = "";
const FlashMessages = ({ flash }) => {
  const [show, setShow] = useState(true);
  useEffect(() => {
    setShow(true);
  }, [flash]);
  if (!flash || !show)
    return null;
  return /* @__PURE__ */ jsxs("div", { className: "flex justify-center", children: [
    flash.element === "flash-success" && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-8 max-w-3xl bg-green-500 rounded", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx("svg", { className: "shrink-0 ml-4 mr-2 w-4 h-4 fill-white", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", children: /* @__PURE__ */ jsx("polygon", { points: "0 11 2 9 7 14 18 3 20 5 7 18" }) }),
        /* @__PURE__ */ jsx("div", { className: "py-4 text-white text-sm font-medium", children: flash.message })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "group mr-2 p-2", onClick: () => setShow(false), children: /* @__PURE__ */ jsx("svg", { className: "block w-2 h-2 fill-green-800 group-hover:fill-white", xmlns: "http://www.w3.org/2000/svg", width: "235.908", height: "235.908", viewBox: "278.046 126.846 235.908 235.908", children: /* @__PURE__ */ jsx("path", { d: "M506.784 134.017c-9.56-9.56-25.06-9.56-34.62 0L396 210.18l-76.164-76.164c-9.56-9.56-25.06-9.56-34.62 0-9.56 9.56-9.56 25.06 0 34.62L361.38 244.8l-76.164 76.165c-9.56 9.56-9.56 25.06 0 34.62 9.56 9.56 25.06 9.56 34.62 0L396 279.42l76.164 76.165c9.56 9.56 25.06 9.56 34.62 0 9.56-9.56 9.56-25.06 0-34.62L430.62 244.8l76.164-76.163c9.56-9.56 9.56-25.06 0-34.62z" }) }) })
    ] }),
    flash.element === "flash-error" && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-8 max-w-3xl bg-red-500 rounded", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx("svg", { className: "shrink-0 ml-4 mr-2 w-4 h-4 fill-white", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", children: /* @__PURE__ */ jsx("path", { d: "M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zm1.41-1.41A8 8 0 1 0 15.66 4.34 8 8 0 0 0 4.34 15.66zm9.9-8.49L11.41 10l2.83 2.83-1.41 1.41L10 11.41l-2.83 2.83-1.41-1.41L8.59 10 5.76 7.17l1.41-1.41L10 8.59l2.83-2.83 1.41 1.41z" }) }),
        /* @__PURE__ */ jsx("div", { className: "py-4 text-white text-sm font-medium", children: flash.message })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "group mr-2 p-2", onClick: () => setShow(false), children: /* @__PURE__ */ jsx("svg", { className: "block w-2 h-2 fill-red-800 group-hover:fill-white", xmlns: "http://www.w3.org/2000/svg", width: "235.908", height: "235.908", viewBox: "278.046 126.846 235.908 235.908", children: /* @__PURE__ */ jsx("path", { d: "M506.784 134.017c-9.56-9.56-25.06-9.56-34.62 0L396 210.18l-76.164-76.164c-9.56-9.56-25.06-9.56-34.62 0-9.56 9.56-9.56 25.06 0 34.62L361.38 244.8l-76.164 76.165c-9.56 9.56-9.56 25.06 0 34.62 9.56 9.56 25.06 9.56 34.62 0L396 279.42l76.164 76.165c9.56 9.56 25.06 9.56 34.62 0 9.56-9.56 9.56-25.06 0-34.62L430.62 244.8l76.164-76.163c9.56-9.56 9.56-25.06 0-34.62z" }) }) })
    ] })
  ] });
};
function Navbar() {
  return /* @__PURE__ */ jsx("header", { className: "bg-gray-900 text-white shadow-lg", children: /* @__PURE__ */ jsx("nav", { className: "container mx-auto px-6 py-4", children: /* @__PURE__ */ jsxs("ul", { className: "flex items-center justify-center space-x-8", children: [
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-indigo-400 transition-colors duration-200 font-medium", children: "Home" }) }),
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "/posts", className: "hover:text-indigo-400 transition-colors duration-200 font-medium", children: "Posts" }) }),
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "/about", className: "hover:text-indigo-400 transition-colors duration-200 font-medium", children: "About" }) }),
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "/contact", className: "hover:text-indigo-400 transition-colors duration-200 font-medium", children: "Contact" }) })
  ] }) }) });
}
function Layout({ children }) {
  const page = usePage();
  const props = page.props;
  return (
    /* flex-col + min-h-screen : la formule magique pour le sticky footer */
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col min-h-screen bg-gray-50", children: [
      /* @__PURE__ */ jsx(Head, { children: /* @__PURE__ */ jsx("title", { children: "My Application" }) }),
      /* @__PURE__ */ jsx(Navbar, {}),
      /* @__PURE__ */ jsxs("main", { className: "flex-grow container mx-auto p-6", children: [
        /* @__PURE__ */ jsx(FlashMessages, { flash: props.flash }),
        children
      ] }),
      /* @__PURE__ */ jsx("footer", { className: "bg-gray-800 p-6 text-white text-center", children: /* @__PURE__ */ jsx("p", { children: "© 2024 My Application" }) })
    ] })
  );
}
createInertiaApp({
  resolve: (name) => {
    const pages = /* @__PURE__ */ Object.assign({ "./Pages/Home/About.jsx": __vite_glob_0_0, "./Pages/Home/Contact.jsx": __vite_glob_0_1, "./Pages/Home/Index.jsx": __vite_glob_0_2, "./Pages/Home/Test.jsx": __vite_glob_0_3, "./Pages/Posts/Index.jsx": __vite_glob_0_4, "./Pages/Posts/Show.jsx": __vite_glob_0_5 });
    let page = pages[`./Pages/${name}.jsx`];
    if (page.default.layout === void 0) {
      page.default.layout = (page2) => /* @__PURE__ */ jsx(Layout, { children: page2 });
    } else {
      return page;
    }
    return page;
  },
  setup({ el, App, props }) {
    createRoot(el).render(/* @__PURE__ */ jsx(App, { ...props }));
  },
  title: (title) => `My App - ${title}`
});
