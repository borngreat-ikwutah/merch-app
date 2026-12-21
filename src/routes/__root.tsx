import {
  HeadContent,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";

import appCss from "../styles/app.css?url";
import { seoConfig } from "../seo";
import { Navbar } from "~/components/shared/navbar";
import { appConfig } from "~/app.config";
import { NotFoundComponent } from "~/components/shared/not-found";

export const Route = createRootRoute({
  notFoundComponent: NotFoundComponent,
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "AOD Stores",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      ...seoConfig.faviconLinks,
      ...appConfig.preconnect.map((href) => ({
        rel: "preconnect",
        href,
      })),
    ],
  }),

  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
