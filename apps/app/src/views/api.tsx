import React from 'react';
import Layout from '@/components/site/Layout';
import BrowserOnly from '@/components/site/BrowserOnly';
import SurfaceExplorer from '@/components/Surface';

/* The explorer owns the viewport and carries its state in the location hash,
   so there is nothing for the server to render that the client would not
   immediately replace. It has three entry points: the SDK for an app, the SDK
   for an addon, and the config file's keys. Its CLI tab points at /cli.
   `pikku doc` prints the SDK in a terminal, for whichever version a project
   actually has installed. */
export default function ApiSurfacePage() {
  return (
    <Layout
      title="API reference"
      description="Everything Pikku gives you to import, and every pikku.config.json key. The CLI has its own reference at /cli."
    >
      {/* `display: contents` so the explorer's grid is unaffected. */}
      <div data-paper-page="" style={{ display: 'contents' }}>
        <h1 className="sr-only">Pikku API reference</h1>
        <BrowserOnly>{() => <SurfaceExplorer />}</BrowserOnly>
      </div>
    </Layout>
  );
}
