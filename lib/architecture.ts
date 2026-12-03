export interface ArchNode {
    label: string;
    note: string;
}

export interface ArchLane {
    name: string;
    nodes: ArchNode[];
}

export interface Architecture {
    id: string;
    title: string;
    summary: string;
    lanes: ArchLane[];
    /** Mermaid flowchart, written top to bottom, each lane left to right. Use diagramSource() for the direction you need. */
    mermaid: string;
}

/** How each type of build is put together. Parts come from the deliverables on the Services rows. */
export const ARCHITECTURES: Architecture[] = [
    {
        id: "landing",
        title: "Landing page",
        summary: "One fast page that gets a visitor to act. Nothing runs in the background that the page does not need.",
        mermaid: `flowchart TB
  subgraph rel["Release"]
    direction LR
    K["Code"] --> BU["Build"]
    BU -->|"next build"| D["Deploy"]
  end
  subgraph visit["Visitor path"]
    direction LR
    V(["Visitor"]) e1@--> B["Browser"]
    B e2@-->|"loads"| N["Next.js page"]
    N e3@--> S["SEO and analytics"]
    N e4@--> C["Contact or booking"]
  end
  rel -->|"published behind a CDN"| visit
  class V start
  class e1,e2,e4 main`,
    lanes: [
            {
                name: "Visitor path",
                nodes: [
                    { label: "Browser", note: "Phone or desktop. The responsive layout adapts to both." },
                    { label: "Next.js page", note: "A custom build, rendered ahead of time so it loads fast." },
                    { label: "SEO and analytics", note: "Metadata and share cards for search, plus analytics to see what works." },
                    { label: "Contact or booking", note: "A form, email link or booking link, wired to where you answer." },
                ],
            },
            {
                name: "Release",
                nodes: [
                    { label: "Code", note: "The Next.js project." },
                    { label: "Build", note: "next build produces the page." },
                    { label: "Deploy", note: "Published to hosting with a CDN in front." },
                ],
            },
        ],
    },
    {
        id: "business",
        title: "Business website with an admin panel",
        summary: "A multi-page public site and a private editor. When you save in the editor, the live pages refresh.",
        mermaid: `flowchart TB
  subgraph edit["Editor path"]
    direction LR
    Y(["You"]) -->|"sign in with a password"| A["/admin editor"]
    A -->|"save changes"| ST[("Content store")]
    ST -->|"changed"| R["Refresh pages"]
  end
  subgraph visit["Visitor path"]
    direction LR
    V(["Visitor"]) e1@--> B["Browser"]
    B e2@--> E["Edge cache"]
    E e3@-->|"cache miss"| S["Next.js site"]
    S e4@--> CS[("Content store")]
  end
  edit -->|"cache rebuilt"| visit
  class V,Y start
  class e1,e2,e3,e4 main`,
    lanes: [
            {
                name: "Visitor path",
                nodes: [
                    { label: "Browser", note: "Visitors read pages and projects." },
                    { label: "Edge cache", note: "Pages are served from the cache, which keeps them fast." },
                    { label: "Next.js site", note: "Multi-page site with social share cards for each page." },
                    { label: "Content store", note: "Projects, pages and copy live as data, not in the code." },
                ],
            },
            {
                name: "Editor path",
                nodes: [
                    { label: "You", note: "Sign in with a password." },
                    { label: "/admin editor", note: "Edit projects, pages and copy without touching code." },
                    { label: "Content store", note: "Your changes are saved." },
                    { label: "Refresh pages", note: "The cached pages are rebuilt so visitors see the change." },
                ],
            },
        ],
    },
    {
        id: "commerce",
        title: "Online store and billing",
        summary: "From product page to paid order to invoice, as one flow you can follow.",
        mermaid: `flowchart TB
  subgraph cust["Customer path"]
    direction LR
    V(["Customer"]) e1@--> B["Browser"]
    B e2@--> P["Product catalogue"]
    P e3@--> CH["Cart and checkout"]
    CH e4@-->|"Stripe or UPI"| PAY{"Payment ok?"}
    PAY -->|"no"| CH
  end
  subgraph back["Back office"]
    direction LR
    O["Order"] --> I["Invoice and billing"]
    I --> T["Order tracking"]
  end
  cust e5@-->|"yes, order created"| back
  class V start
  class e1,e2,e3,e4,e5 main`,
    lanes: [
            {
                name: "Customer path",
                nodes: [
                    { label: "Browser", note: "Customers browse and add to cart." },
                    { label: "Product catalogue", note: "Products, categories and prices." },
                    { label: "Cart and checkout", note: "Collects the order and the delivery details." },
                    { label: "Payment", note: "Stripe or UPI." },
                ],
            },
            {
                name: "Back office",
                nodes: [
                    { label: "Order", note: "Created once payment is confirmed." },
                    { label: "Invoice and billing", note: "An invoice is generated for every order." },
                    { label: "Order tracking", note: "Customers and you can follow each order." },
                ],
            },
        ],
    },
    {
        id: "app",
        title: "Custom web app or B2B platform",
        summary: "A product with accounts, rules about who can do what, and data that persists.",
        mermaid: `flowchart TB
  subgraph rel["Release"]
    direction LR
    K["Code"] --> BU["Build"]
    BU --> D["Cloud deploy"]
  end
  subgraph req["Request path"]
    direction LR
    U(["User"]) e1@--> B["Browser"]
    B e2@--> N["Next.js"]
    N e3@--> A["API"]
    A e4@--> R{"Role allowed?"}
    R e5@-->|"yes"| DB[("Database<br/>MongoDB,<br/>PostgreSQL<br/>or Redis")]
    R -->|"no"| X["Request refused"]
  end
  rel -->|"runs"| req
  class U start
  class e1,e2,e3,e4,e5 main`,
    lanes: [
            {
                name: "Request path",
                nodes: [
                    { label: "Browser", note: "The interface your users work in." },
                    { label: "Next.js", note: "Pages and the app shell." },
                    { label: "API", note: "Logins and roles decide what each user can read or change." },
                    { label: "Database", note: "MongoDB, PostgreSQL or Redis, chosen to fit the data." },
                ],
            },
            {
                name: "Release",
                nodes: [
                    { label: "Code", note: "The project in version control." },
                    { label: "Build", note: "Compiled and checked." },
                    { label: "Cloud deploy", note: "Runs on cloud hosting." },
                ],
            },
        ],
    },
];

export function getArchitecture(id: string): Architecture | undefined {
    return ARCHITECTURES.find((a) => a.id === id);
}

/** The architecture's Mermaid text for a direction (lanes run LR on wide screens, TB on phones). */
export function diagramSource(arch: Architecture, dir: "LR" | "TB"): string {
    return dir === "LR" ? arch.mermaid : arch.mermaid.replace(/direction LR/g, "direction TB");
}
