## SSR - Server Side Rendering
This is default behaviour of Next.js

## SSG - Static Site Generation
Any content which does not have network calls is a static page by default.

It will generate static html files at build time. It can be used for pages that don't change often.


## ISG or ISR - Incremental Static Regeneration
fetch in next.js caches the response However, there are exceptions, fetch requests are not cached when:

- Use inside a Server Action.
- Used inside a Router Handler that uses the POST method.

If you want to update the data on your page after it has been generated, then use this.

## Environment Variables

## .env.local file
- First priority over env vars is .env.local file.

- To store sensitive information like API keys and passwords. This file should never be pushed to github as it contains private info.

## .env file
To store environment variables. These are public and can be seen by anyone who clones the repo.

## style jsx
- Inline styling using javascript.
- local styles can be written here.

```js
<div className="container">
    <style jsx>{`
        .container {
            background-color: red;
        }
    `}</style>
</div>
```
