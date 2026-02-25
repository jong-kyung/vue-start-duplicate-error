/// <reference types="vite/client" />
import { Body, HeadContent, Html, Outlet, Scripts, createRootRoute } from "@tanstack/vue-router";

import { TanStackRouterDevtoolsInProd } from "@tanstack/vue-router-devtools";
import appCss from "~/styles/app.css?url";
import { seo } from "~/utils/seo";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      ...seo({
        title: "TanStack Start | Type-Safe, Client-First, Full-Stack Vue Framework",
        description: `TanStack Start is a type-safe, client-first, full-stack Vue framework. `,
      }),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/favicon-16x16.png",
      },
      { rel: "manifest", href: "/site.webmanifest", color: "#fffff" },
      { rel: "icon", href: "/favicon.ico" },
    ],
    styles: [
      {
        media: "all and (min-width: 500px)",
        children: `
        .inline-div {
          color: white;
          background-color: gray;
          max-width: 250px;
        }`,
      },
    ],
  }),
  errorComponent: (props) => <p>{props.error.stack}</p>,
  component: RootComponent,
});

function RootComponent() {
  return (
    <Html>
      <head>
        <HeadContent />
      </head>
      <Body>
        <Outlet />
        <div class='inline-div'>This is an inline styled div</div>
        <TanStackRouterDevtoolsInProd />
        <Scripts />
      </Body>
    </Html>
  );
}
