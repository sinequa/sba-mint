# Getting started (/mint/start)



Four pages, in order. They assume you have never seen Sinequa: the first gets something on
screen, the second connects it to your own server, the third makes a change you can see.

<Callout title="What Mint is">
  Mint is not a library you install — it is an **application you start from**. You clone it, point
  it at a Sinequa server, and change it. There is no upgrade path back to an upstream: the code
  becomes yours the moment you copy it, which is why the pages that follow tell you *where* to
  change things rather than only *how*.
</Callout>

<Cards>
  <Card title="Install and run" href="/mint/start/install-and-run">
    Prerequisites, one `npm install`, one `npm start` — and a working search page in a browser,
    against a public demo server, before any configuration of your own.
  </Card>

  <Card title="Connect a backend" href="/mint/start/connect-a-backend">
    The four things that decide which server the application talks to, why a development build
    needs a proxy at all, and how authentication is chosen for you.
  </Card>

  <Card title="Your first change" href="/mint/start/first-customization">
    Replace the logo. Small on purpose: it is the shortest path through the layering that every
    other customisation in Mint follows.
  </Card>

  <Card title="Glossary" href="/mint/start/glossary">
    The terms this documentation uses that belong to Mint rather than to the platform.
  </Card>
</Cards>

## The platform's own vocabulary [#the-platforms-own-vocabulary]

Mint talks to Sinequa through `@sinequa/atomic`, and that library's documentation already
teaches the backend — what an *app* is, what a *query web service* is, why a query carries a
`name` that has nothing to do with the search text. It is not repeated here, because two
explanations of the same thing drift apart.

<Cards>
  <Card title="Sinequa in 5 minutes" href="/atomic/start/sinequa-in-5-minutes">
    The backend concepts every example in this documentation assumes. The shortest useful read
    if you are new to the platform.
  </Card>

  <Card title="Platform glossary" href="/atomic/start/glossary">
    Every platform term, defined once.
  </Card>
</Cards>
