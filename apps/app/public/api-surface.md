# Pikku API surface (pikku 0.12.224)

Every door you import from in an app, and what each exports. Generated from the installed CLI (`pikku doc`). Run `pikku doc <name>` for one export in full.

#pikku/db — create a function

  Declares the tables a project keeps, in `db/tables.ts`: `defineTables` and the
  column types it takes. `pikku db generate` writes the SQL from the declaration
  and `pikku db migrate` applies it and regenerates the types.

  ColumnAnnotation  (interface)
      What a column says about itself beyond its shape: how private it is, how
      it is held at rest, and how it is typed. Carried on the column
      declaration, so one place gives a table's shape and its classification.
      9 keys — pikku doc ColumnAnnotation

  ColumnConstraints  (interface)
      What a column's value may be, beyond its type. The database enforces
      `enum`, `min`, `max`, `minLength` and `maxLength` as named `CHECK`
      constraints (`<table>_<column>_<kind>_check`); `pattern` is checked in the
      generated Zod schema only, because engines disagree on regular expression
      syntax.
      6 keys — pikku doc ColumnConstraints

  ColumnDeclaration  (type)
      One column. A `type` is required unless the column `references` another,
      in which case it inherits the type of the column it points at.
      25 keys — pikku doc ColumnDeclaration

  ColumnDefault  (type)
      A column default.

  ColumnFields  (interface)
      The parts of a column declaration that do not depend on its type.
      24 keys — pikku doc ColumnFields

  ColumnOnUpdate  (type)
      What a column is set to when an `UPDATE` does not set it itself.

  ColumnType  (type)
      A column's type, in engine-neutral words.

  DbEngine  (type)
      The engines a declaration compiles for. `sqlite` covers libSQL and Turso.

  DeclareOnlyColumnDeclaration  (type)
      One column of a `declareOnly` table. The type is read from the column the
      migrations create, so declaring one is optional; a declared `type`,
      `tsType` or `kind` that disagrees with that column is an error.
      25 keys — pikku doc DeclareOnlyColumnDeclaration

  DeclareOnlyTableDeclaration  (interface)
      The table is created by something else — a hand-written migration, or
      another package such as Better Auth — and declared here only for its types
      and annotations. No SQL is generated for it; its columns are checked
      against the table the migrations create.
      5 keys — pikku doc DeclareOnlyTableDeclaration

  defineTables  (function)
      Declare an app's tables. Returns the declaration unchanged; it exists so
      the object is checked against the vocabulary where it is written.
      example — pikku doc defineTables

  EngineSql  (type)
      SQL written once per engine. Only the key for the project's configured
      engine (`db.engine`) is required; a missing one is an error naming the
      column and the engine, and an unknown key is an error too. Written in
      physical names.
      3 keys — pikku doc EngineSql

  IndexDeclaration  (interface)
      An index over one or more columns.
      4 keys — pikku doc IndexDeclaration

  ManagedTableDeclaration  (interface)
      A table `pikku db generate` writes SQL for.
      6 keys — pikku doc ManagedTableDeclaration

  NamedConstraint  (interface)
      A table-level constraint that keeps a name it already has in a deployed
      database, so declaring it does not rename it.
      2 keys — pikku doc NamedConstraint

  OnDelete  (type)
      What happens to a row when the row its foreign key points at is deleted.
      The default is `restrict`: deleting a referenced row fails until whatever
      points at it is dealt with.

  TableAnnotations  (type)
      Annotations and constraints keyed by table, then column, spelled the way
      the statements spell them.

  TableDeclaration  (type)
      One table.
      5 keys — pikku doc TableDeclaration

  TablesDeclaration  (type)
      An app's tables, keyed by table name.

  Load the pikku-kysely and pikku-addon skill before writing this if you need how rather than what.

#pikku/function — create a function

  The function definers every wiring eventually points at, and the types they
  are written against. A function is handed services, then its input, then the
  wire — and the wire is where the request lives: `session`, `setSession`,
  `clearSession`, `http`, `channel`, `rpc`. None of those are exports, so they
  are not listed here; destructure them from the third argument.

  EventHubTopic  (type)
      Every topic a `pikkuSubscribeFunc` can return. Generated: a topic that no
      subscribe function declares cannot be published.
      never

  Filter  (type)
      Recursive filter tree: an array is an AND of its children; an object is an
      OR of its children, keyed by arbitrary unique labels that are ignored at
      evaluation time; a single-key object is a leaf predicate.
      Filter<F>

  InferSchemaOutput  (type)
      Helper type to infer the output type from a Standard Schema
      InferSchemaOutput<T>

  ListInput  (interface)
      A list function is an ordinary `pikkuFunc` whose input and output adopt
      these shapes. They are purely structural — no runtime behaviour attaches
      to them — and exist so MCP tools, agents, RPC clients and widget libraries
      all reason about cursor, filter, sort and search the same way.
      5 keys — pikku doc ListInput

  ListOutput  (interface)
      The output a list function returns: one page of rows and the cursor for
      the next.
      3 keys — pikku doc ListOutput

  NodeConfig  (type)
      Inline node configuration for function definitions.

  pikkuApprovalDescription  (function)
      Factory function for creating approval description functions with
      tree-shaking support.
      example — pikku doc pikkuApprovalDescription

  PikkuApprovalDescription  (type)
      A function that generates a human-readable description of a pending
      approval action. Used by AI agents to show meaningful approval prompts
      instead of raw tool arguments.
      PikkuApprovalDescription<In, RequiredServices>

  pikkuFunc  (function)
      Creates a Pikku function that can be either session-aware or sessionless.
      This is the main function wrapper for creating API endpoints.
      25 keys — pikku doc pikkuFunc

  PikkuFunction  (type)
      A session-aware API function that requires user authentication. Use this
      for protected endpoints that need access to user session data.
      PikkuFunction<In, Out, RequiredWires, RequiredServices>

  PikkuFunctionConfig  (type)
      Configuration object for Pikku functions with optional middleware,
      permissions, tags, and documentation. This type wraps
      CorePikkuFunctionConfig with the user's custom types.
      30 keys — pikku doc PikkuFunctionConfig

  PikkuFunctionSessionless  (type)
      A sessionless API function that doesn't require user authentication. Use
      this for public endpoints, health checks, or operations that don't need
      user context.
      PikkuFunctionSessionless<In, Out, RequiredWires, RequiredServices, ScenarioOut>

  pikkuListFunc  (function)
      A `pikkuFunc` whose input and output are already the shared list shape —
      filters, sort, paging in; rows and a total out — so a listing endpoint
      pages the same way everywhere.
      30 keys — pikku doc pikkuListFunc

  pikkuRemoteChannelFunc  (function)
      Declares a capability the connected client answers, reachable from any
      `wireChannel` function as `channel.remote(name, input)`.
      24 keys — pikku doc pikkuRemoteChannelFunc

  pikkuSessionlessFunc  (function)
      Creates a sessionless Pikku function that doesn't require user
      authentication. Use this for public endpoints, webhooks, or background
      tasks.
      24 keys — pikku doc pikkuSessionlessFunc

  pikkuSubscribeFunc  (function)
      Declares the one way a stream subscribes to the event hub: the body
      decides which topic the caller may follow and returns it. It runs like any
      other function (session, scopes, `pikkuPermission` guards), and only when
      it returns is the stream subscribed; a throw means no subscription.
      30 keys — pikku doc pikkuSubscribeFunc

  pikkuVoidFunc  (function)
      Creates a function that takes no input and returns no output. Useful for
      health checks, triggers, or cleanup operations.
      example — pikku doc pikkuVoidFunc

  ref  (function)
      References a registered function by name for use in any wiring. Works for
      both local and addon functions — resolves via RPC at runtime.
      example — pikku doc ref

  refChannel  (function)
      Names a channel an installed addon wires, for connecting to it without
      hardcoding its name.
      example — pikku doc refChannel

  refCLI  (function)
      Names a CLI command an installed addon wires, for invoking it without
      hardcoding its name.
      example — pikku doc refCLI

  refHTTP  (function)
      Names an HTTP route an installed addon wires, so you can link or redirect
      to it without hardcoding a path the addon may move.
      example — pikku doc refHTTP

  Services  (interface)
      Everything a function is handed as its first argument: the singleton
      services plus whatever is built per request. This is the type to widen
      when you add a service.
      36 keys — pikku doc Services

  Session  (type)
      The signed-in user as this project defines it. Reached on the wire as
      `session`, and replaced with `setSession`.
      6 keys — pikku doc Session

  SingletonServices  (interface)
      The services that live for the process — the ones built once in
      `createConfig`/ `createSingletonServices` and shared by every request.
      36 keys — pikku doc SingletonServices

  WiredServices  (type)
      The services a wired function actually receives. The inspector records
      which services each wired `func`, `permissions` and `middleware`
      destructures and emits them as `RequiredSingletonServices`; intersecting
      that here makes those services **non-optional** at every call site. A
      service is optional only when nothing destructures it — in which case it
      is never created either. This is why an `if (!service)` guard inside a
      function body is always dead code.
      35 keys — pikku doc WiredServices

  Load the pikku-concepts skill before writing this if you need how rather than what.

#pikku/setup — create a function

  The factories a project declares exactly once — its config, its singleton
  services and its per-wire services — and, for an application, the server
  lifecycle that runs work before and after the server starts and stops. An
  addon declares the first three in its own flavour, handed the logger,
  variables and secrets the host application already built, and has no
  lifecycle: it does not own a server. Everything else on this page is imported
  by features; these are imported by bootstrap and then left alone.

  Config  (interface)
      This project's own config — whatever `createConfig` returns. Every
      singleton service is built from it.
      7 keys — pikku doc Config

  pikkuConfig  (function)
      Creates a Pikku config factory. Use this to define your application's
      configuration factory.
      example — pikku doc pikkuConfig

  pikkuServerLifecycle  (function)
      Declares the work to run around the server's life: `beforeStart`,
      `afterStart`, `beforeStop` and `afterStop`. Each is optional and receives
      the singleton services, already created and already set, so startup work
      that needs a service — migrations, seeding, starting a queue consumer —
      belongs here rather than in the services factory.
      4 keys — pikku doc pikkuServerLifecycle

  pikkuServices  (function)
      Creates a Pikku singleton services factory. Use this to define services
      that are created once and shared across all requests.
      example — pikku doc pikkuServices

  pikkuWireServices  (function)
      Creates a Pikku wire services factory. Use this to define services that
      are created per-request/session.
      example — pikku doc pikkuWireServices

  Load the pikku-services skill before writing this if you need how rather than what.

@pikku/core/types — create a function

  The third argument of a function body: `rpc` and `getCredential` are always
  there; the rest depend on what wired the call, so `http`, `channel`, `queue`
  and the like are undefined elsewhere.

  PikkuWire  (type)
      The second argument of every Pikku function: what this invocation knows
      about how it was called. `rpc` and the credential readers are always
      present; each transport fills in its own key (`http`, `channel`, `queue`,
      `workflow`, …) and leaves the rest undefined, and `session` is typed as
      present only for functions that require one.
      pikku doc PikkuWire

  No skill teaches this door — what is above is the whole of it.

#pikku/addon — enhance it

  Installs an addon into this application, on its own or over rpc against a
  remote one.

  wireAddon  (function)
      Installs an addon into this project: its functions, wirings and scopes
      become part of the app, under the namespace and options given here.
      23 keys — pikku doc wireAddon

  wireRemoteAddon  (function)
      Installs an addon that runs as its own deployed service: the contract is
      local, the calls go over the wire to the addon's own host.
      10 keys — pikku doc wireRemoteAddon

  Load the pikku-addon skill before writing this if you need how rather than what.

#pikku/analytics — enhance it

  The events a project can measure, declared by name so the generated ingest
  knows what to accept. Where they go is an AnalyticsService on singleton
  services; what a function records into is the analytics service on the
  invocation.

  AnalyticsClientContext  (interface)
      Its presence, not `at`, is what marks a record as relayed from a browser —
      a beacon is free to omit `at`.
      1 keys — pikku doc AnalyticsClientContext

  AnalyticsEventBase  (type)
      The constraint a project's declared event union is checked against.
      1 keys — pikku doc AnalyticsEventBase

  AnalyticsEventDefinitions  (type)
      Events keyed by name; each value is the schema for that event's props.

  AnalyticsEventMap  (type)
      What an analytics sink is given at registration: event names as keys,
      whatever the sink needs per event as values.

  AnalyticsEventPropsSchema  (type)
      The schema for one event's props. The generated ingest rebuilds each
      member of the union as `z.object(schema.shape)` so it can attach the event
      name, so a schema with no `shape` — a union, a primitive, a schema from a
      library that does not expose one — is not something an event can be
      declared with, and saying so here fails at the declaration rather than in
      generated code.
      2 keys — pikku doc AnalyticsEventPropsSchema

  AnalyticsEventSink  (interface)
      A destination for accepted events. It receives only the events named in
      the map it was registered with: an event absent from the map never reaches
      it, so a new event is invisible to a destination until someone adds it
      there.
      2 keys — pikku doc AnalyticsEventSink

  AnalyticsIdentity  (interface)
      Stamped server-side from the session and never read from the request body,
      which is what makes an unauthenticated ingest safe to expose.
      6 keys — pikku doc AnalyticsIdentity

  AnalyticsIdentityResolver  (type)
      Resolves the half of the identity pikku cannot know, from the wire.

  AnalyticsLog  (interface)
      `services.analytics`: buffered for the invocation, flushed when it ends,
      always best-effort. `record` is a method rather than a property so an app
      can narrow `Events` in its own `SingletonServices`.
      3 keys — pikku doc AnalyticsLog

  AnalyticsRecord  (interface)
      What an event becomes once pikku has accepted it, and the only shape an
      {@link AnalyticsService} is ever handed.
      9 keys — pikku doc AnalyticsRecord

  AnalyticsService  (interface)
      Where accepted events go. Pikku validates, identifies and batches them; it
      does not store them.
      1 keys — pikku doc AnalyticsService

  AnalyticsSinkRegistry  (class)
      The analytics sinks of this process. Core creates one before the app's
      `createSingletonServices` runs and hands it in as `analyticsSinks`; the
      app registers sinks in plain code. Fails closed: a sink receives only the
      events its map names.
      3 keys — pikku doc AnalyticsSinkRegistry

  anonymousAnalyticsIdentity  (function)
      Mints a device-scoped id for visitors who have no session yet.
      example — pikku doc anonymousAnalyticsIdentity

  composeAnalyticsIdentity  (function)
      Runs resolvers in order, each seeing what the ones before it produced.
      example — pikku doc composeAnalyticsIdentity

  cookieAnalyticsIdentity  (function)
      Reads the browser-originated half of the identity off first-party cookies.
      2 keys — pikku doc cookieAnalyticsIdentity

  createAnalyticsSinks  (function)
      A new, empty registry, for a runtime that does not go through `pikku dev`,
      `serve` or a standalone build.
      example — pikku doc createAnalyticsSinks

  defineAnalyticsEvents  (function)
      Declare what a module can measure. Call it as often as suits the project;
      the CLI unions every declaration into the ingest schema.
      example — pikku doc defineAnalyticsEvents

  LoggerAnalyticsService  (class)
      What an app gets before it has chosen a store. There is deliberately no
      noop: a validated wire with nowhere for the events to go is
      indistinguishable from a broken one.
      2 keys — pikku doc LoggerAnalyticsService

  mintCookie  (function)
      Reads a first-party cookie, creating and setting it when absent.
      37 keys — pikku doc mintCookie

  randomDigits  (function)
      Cryptographically random digits, the shape both vendor formats use.
      example — pikku doc randomDigits

  No skill teaches this door — what is above is the whole of it.

#pikku/attention — enhance it

  Says whether one widget of an addon's arranged screens needs a look.
  `pikkuAttentionFunc({ widget, every, func })` in a `*.attention.ts` file
  returns nothing when all is fine, or `{ score, verdict?, reason?, impact?,
  since? }`. An app with `scaffold.attention` runs it, on demand and from one
  timer when the stored run is older than `every`, and keeps the latest run per
  project and widget with `updatedAt`.

  AttentionFuncInput  (type)
      The input every attention func receives.
      1 keys — pikku doc AttentionFuncInput

  AttentionScore  (type)
      What an attention func returns when something needs a look. Returning
      nothing means all is fine.
      5 keys — pikku doc AttentionScore

  pikkuAttentionFunc  (function)
      Declares what a widget needs attention for. Return nothing when all is
      fine, or `{ score: 0..1, verdict?, reason?, impact?, since? }` when it is
      not. Declare it in a `*.attention.ts` file; `widget` is a
      `<screen>.<slot>` of this plugin's own arranged screens.
      4 keys — pikku doc pikkuAttentionFunc

  Load the pikku-addon-screens skill before writing this if you need how rather than what.

#pikku/caches — enhance it

  Typed, namespaced caches declared with their schema and ttl, so the build can
  check them and the cache service reads each prefix back as its type.

  CachesMap  (interface)
      Every cache this project declares with `defineCache`, keyed by prefix:
      what `cache.set` takes (the schema's input) and `cache.get` returns (its
      output).

  defineCache  (function)
      Declares a typed, namespaced cache. The inspector checks it at build time
      and the CLI generates a `TypedCacheService` from every declaration, which
      is what makes `cache.get('prefix', key)` return the schema's type.
      4 keys — pikku doc defineCache

  TypedCacheService  (class)
      The `cache` service as this project sees it: each call names a declared
      cache, so the value is typed and the ttl is the declared one.
      6 keys — pikku doc TypedCacheService

  Load the pikku-services skill before writing this if you need how rather than what.

content — files: one whole upload, worked through

  The service is `content` on `services`. Adapt the steps below: a function
  signs the upload, the browser sends the file, a function saves the key, and a
  function signs each read. `getUploadURL` answers `{ uploadUrl, fileKey,
  uploadHeaders?, uploadMethod? }`, and `getDownloadURL` takes `{ bucket, key,
  visibility?, expiresInSeconds? }`.

  the key, built on the server
    /**
     * Build a safe, namespaced storage key.
     *
     * Two rules, both of which matter more than they look. Private files live
     * under the owner's id so nobody can guess their way into someone else's, and
     * the uuid stops both collisions and name-guessing. The client's own file name
     * survives only as a sanitised suffix — using it as the key is how a caller
     * gets to choose where their bytes land.
     */
    export const buildFileKey = (
      visibility: 'public' | 'private',
      ownerId: string,
      fileName: string
    ): string => {
      const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80)
      const prefix = visibility === 'public' ? 'public' : ownerId
      // Global crypto, not `node:crypto`: this same function runs in a Cloudflare
      // Worker, where the node module does not resolve.
      return `${prefix}/${crypto.randomUUID()}-${safeName}`
    }

  the permissions
    // The key came back from the client, so it proves nothing until it is checked.
    // Saving another order's key would make the read hand that file out.
    export const fileKeyIsUnderOrder = pikkuPermission(
      async (_services, data: { orderId: string; fileKey: string }) =>
        data.fileKey.startsWith(`${data.orderId}/`)
    )

    export const fileKeyIsStored = pikkuPermission(
      async ({ content }, { fileKey }: { fileKey: string }) => {
        const stored = await content.listFilesByPrefix(BUCKET, fileKey)
        return stored.includes(fileKey)
      }
    )

  sign the upload
    export const requestDamagePhotoUpload = pikkuFunc({
      expose: true,
      description: 'A URL the shopper can upload a photo of a damaged item to.',
      input: RequestDamagePhotoUploadInput,
      output: RequestDamagePhotoUploadOutput,
      permissions: { owner: isOrderOwner },
      func: async ({ content }, { orderId, fileName, contentType }) => {
        // The server builds the key, so a caller cannot choose where bytes land.
        const fileKey = buildFileKey('private', orderId, fileName)
        const { uploadUrl, uploadMethod, uploadHeaders } =
          await content.getUploadURL({ bucket: BUCKET, fileKey, contentType })
        return { uploadUrl, uploadMethod, uploadHeaders, fileKey }
      },
    })

  save the key
    export const saveDamagePhoto = pikkuFunc({
      expose: true,
      description: 'Record the uploaded damage photo against the order.',
      input: SaveDamagePhotoInput,
      // One group, as an array, so all three must pass. Separate keys would be OR'd.
      permissions: { photo: [isOrderOwner, fileKeyIsUnderOrder, fileKeyIsStored] },
      func: async ({ kysely }, { orderId, fileKey, contentType }) => {
        await kysely
          .updateTable('order')
          .set({
            damagePhotoKey: fileKey,
            damagePhotoType: contentType,
            updatedAt: new Date().toISOString(),
          })
          .where('orderId', '=', orderId)
          .execute()
      },
    })

  sign a read
    // Whoever gets this URL can read the file until it expires, so the permission
    // on this function is what decides who may read it.
    export const getDamagePhotoUrl = pikkuFunc({
      expose: true,
      readonly: true,
      description: 'A short-lived URL for the damage photo on an order.',
      input: GetDamagePhotoUrlInput,
      output: GetDamagePhotoUrlOutput,
      permissions: { owner: isOrderOwner },
      func: async ({ kysely, content }, { orderId }) => {
        const order = await kysely
          .selectFrom('order')
          .select('damagePhotoKey')
          .where('orderId', '=', orderId)
          .executeTakeFirst()
        if (!order?.damagePhotoKey) throw new NotFoundError()

        const url = await content.getDownloadURL({
          bucket: BUCKET,
          key: order.damagePhotoKey,
          expiresInSeconds: 300,
        })
        return { url }
      },
    })

  the routes
    // The browser PUTs the bytes straight at storage using the presigned URL, then
    // reads them back through a signed link. Neither the upload nor the download
    // passes through this server.
    wireHTTP({
      method: 'post',
      route: '/items/:itemId/photo',
      func: requestItemPhotoUpload,
      auth: true,
    })
    wireHTTP({
      method: 'get',
      route: '/items/:itemId/photo',
      func: getItemPhotoUrl,
      auth: false,
    })

    // A private file: the same loop, plus a call that saves the key once the bytes
    // have arrived, and a permission on the call that hands out the read URL.
    wireHTTP({
      method: 'post',
      route: '/orders/:orderId/damage-photo/upload',
      func: requestDamagePhotoUpload,
      auth: true,
    })
    wireHTTP({
      method: 'post',
      route: '/orders/:orderId/damage-photo',
      func: saveDamagePhoto,
      auth: true,
    })
    wireHTTP({
      method: 'get',
      route: '/orders/:orderId/damage-photo',
      func: getDamagePhotoUrl,
      auth: true,
    })
    wireHTTP({
      method: 'post',
      route: '/orders/:orderId/damage-photo/describe',
      func: describeDamagePhoto,
      auth: true,
    })

  the browser
    export async function uploadDamagePhoto(
      orderId: string,
      photo: File,
      contentType: 'image/jpeg' | 'image/png' | 'image/webp'
    ) {
      const serverUrl = 'http://localhost:4000'
      pikkuFetch.setServerUrl(serverUrl)
      pikkuFetch.setAuthorizationJWT('user-jwt-token')

      const upload = await pikkuFetch.post('/orders/:orderId/damage-photo/upload', {
        orderId,
        fileName: photo.name,
        contentType,
      })

      // The file itself is the body, sent without the session: the URL is the
      // grant. `uploadFile` resolves a relative URL against the server URL, and
      // throws if the upload fails, so the key is only saved once the bytes landed.
      const { fileKey } = await pikkuFetch.uploadFile(upload, photo, contentType)

      await pikkuFetch.post('/orders/:orderId/damage-photo', {
        orderId,
        fileKey,
        contentType,
      })

      // A fresh URL per view: it expires, the key does not. <img src={url} />
      const { url } = await pikkuFetch.get('/orders/:orderId/damage-photo', {
        orderId,
      })
      // `url` may be relative to the API server; absolute URLs pass through.
      return new URL(url, serverUrl).toString()
    }

#pikku/error — enhance it

  The errors your functions throw and the HTTP status each one maps to, so a
  thrown error is part of the contract rather than a stack trace.

  addError  (function)
      Registers one of your own error classes with the HTTP status and message
      it should produce, so throwing it maps to a real response instead of a
      500.
      3 keys — pikku doc addError

  ErrorDetails  (interface)
      What {@link addError} registers against an error class.
      3 keys — pikku doc ErrorDetails

  FieldProblem  (interface)
      One refused value. `limit` is the bound that was crossed, where there is
      one. A module with rules of its own widens `Rule`, as collections do.
      3 keys — pikku doc FieldProblem

  FieldRule  (type)
      Why one value broke its schema. `path` names the value, from the top of
      the request.

  isExpectedError  (function)
      A `PikkuError`, or any error carrying `expected: true` — the marker that
      survives serialization across a workflow step boundary and rehydration as
      a plain `Error`. Callers log the message alone for these, the full stack
      for everything else.
      example — pikku doc isExpectedError

  NetworkHostRefusal  (interface)
      Who was refused and why, as carried by {@link NetworkHostNotAllowedError}.
      4 keys — pikku doc NetworkHostRefusal

  NetworkRefusalReason  (type)
      Why an outbound request was refused by {@link NetworkHostNotAllowedError}.

  PikkuError  (class)
      Base class for errors a function throws on purpose. Subclass it and
      register the subclass with {@link addError} to choose the status and
      message the caller gets; an unregistered error answers 500. `name` is set
      to the subclass's name, and {@link isExpectedError} treats every
      `PikkuError` as expected, so it is logged by message rather than with a
      stack trace.
      new PikkuError(message?: string)

  SerializedError  (interface)
      An error flattened to plain data so it can cross a process, queue or
      workflow-step boundary.
      4 keys — pikku doc SerializedError

  48 error classes, each thrown to produce its HTTP status:
    AgentOutputValidationError 502        AIProviderAuthError 401               AIProviderNotConfiguredError 503
    BadGatewayError 502                   BadRequestError 400                   ConflictError 409
    CredentialRejectedError 403           ExpectationFailedError 417            FeatureUnavailableError 503
    ForbiddenError 403                    GatewayTimeoutError 504               GoneError 410
    HTTPVersionNotSupportedError 505      InternalServerError 500               InvalidMiddlewareWireError 500
    InvalidOriginError 403                InvalidSessionError 401               LengthRequiredError 411
    LocalEnvironmentOnlyError 403         LockedError 423                       MaxComputeTimeReachedError 524
    MethodNotAllowedError 405             MissingCredentialError 403            MissingSchemaError 500
    MissingScopeError 403                 MissingServiceError 500               MissingSessionError 401
    NetworkHostNotAllowedError 500        NotAcceptableError 406                NotFoundError 404
    NotImplementedError 501               PayloadTooLargeError 413              PaymentRequiredError 402
    PikkuMissingMetaError 500             PreconditionFailedError 412           ProxyAuthenticationRequiredError 407
    RangeNotSatisfiableError 416          ReadonlySessionError 403              RequestTimeoutError 408
    ServiceUnavailableError 503           SystemRoleImmutableError 409          SystemRoleShadowedError 409
    TooManyRequestsError 429              UnauthorizedError 401                 UnprocessableContentError 422
    UnsupportedMediaTypeError 415         URITooLongError 414                   WeakKeyMaterialError 500

  No skill teaches this door — what is above is the whole of it.

#pikku/keypairs — enhance it

  Asymmetric key pairs a project signs or seals with, declared by name with
  their algorithm, purpose, rotation and verify grace so the build can check
  them. The declaration never holds key material.

  defineKeyPair  (function)
      Declares an asymmetric key pair by name: algorithm, purpose, rotation,
      verify grace and scope. The CLI collects every declaration into a
      `KeyPairsMap`, so `keys.sign` only accepts signing names and `keys.open`
      only sealing names. The declaration never holds key material.
      13 keys — pikku doc defineKeyPair

  KeyPairsMap  (type)
      Every key pair the project declares with `defineKeyPair`, by name, with
      its use.

  SealingKeyName  (type)
      Names of the sealing key pairs: what `keys.open` accepts.
      never

  SigningKeyName  (type)
      Names of the signing key pairs: what `keys.sign` accepts.
      never

  No skill teaches this door — what is above is the whole of it.

#pikku/middleware — enhance it

  Middleware is one concept regardless of what it ends up attached to, so it is
  one import: define it here, then register it globally, against a tag, or
  against an HTTP route or channel.

  addChannelMiddleware  (function)
      Attaches channel middleware to every channel carrying the given tag, so
      the channels themselves stay free of the wiring.
      example — pikku doc addChannelMiddleware

  addGlobalMiddleware  (function)
      Wire-agnostic global middleware. Runs at the top of every wiring's
      middleware chain — before wire-, tag-, and function-level entries.
      example — pikku doc addGlobalMiddleware

  addHTTPMiddleware  (function)
      Registers HTTP middleware either globally or for a specific route pattern.
      example — pikku doc addHTTPMiddleware

  addTagMiddleware  (function)
      Tag-scoped middleware. Applies to any wiring that carries the matching
      tag.
      example — pikku doc addTagMiddleware

  authAPIKey  (function)
      Reads an API key from the request and JWT-decodes it into a session.
      Leaves an existing session alone, so it composes with other auth
      middleware.
      1 keys — pikku doc authAPIKey

  authBearer  (function)
      Validates a bearer token: JWT-decoded by default, or compared in constant
      time against a static `value` or a `secretId` resolved through the secrets
      service per request. Pass `verify` instead to look the token up yourself
      (opaque, hashed or revocable tokens); it fails closed.
      2 keys — pikku doc authBearer

  authCookie  (function)
      Reads a JWT session from a cookie, and re-issues the cookie after the
      request whenever the session changed (e.g. after login).
      3 keys — pikku doc authCookie

  cors  (function)
      Sets CORS headers on every response and short-circuits OPTIONS preflight
      with a 204. `origin: true` reflects the request origin; an array reflects
      a matching origin and otherwise sends no `Access-Control-Allow-Origin` at
      all, so the browser reports "origin not allowed" rather than an origin
      mismatch against whichever entry happened to be first.
      6 keys — pikku doc cors

  MiddlewarePriority  (type)
      Execution order: `highest` runs first (outermost in the onion), `lowest`
      runs last, closest to the function.

  pikkuAgentMiddleware  (function)
      Declares middleware for an agent run — hooks around the model call, its
      tool calls and the run's state.
      7 keys — pikku doc pikkuAgentMiddleware

  pikkuChannelMiddleware  (function)
      Declares middleware for a channel — it runs around the connection and its
      messages rather than around a single request.
      example — pikku doc pikkuChannelMiddleware

  PikkuChannelMiddleware  (type)
      The shape of channel middleware — it runs around the connection and its
      messages rather than around a single request.
      PikkuChannelMiddleware<RequiredServices, Event>

  pikkuChannelMiddlewareFactory  (function)
      Declares channel middleware that takes options, so one definition can be
      wired several times with different configuration.
      example — pikku doc pikkuChannelMiddlewareFactory

  pikkuMiddleware  (function)
      Factory function for creating middleware with tree-shaking support.
      Supports both direct function and configuration object syntax.
      example — pikku doc pikkuMiddleware

  PikkuMiddleware  (type)
      Type-safe middleware definition that can access your application's
      services and session. Use this to define reusable middleware that can be
      applied to multiple wirings.
      PikkuMiddleware<RequiredServices>

  pikkuMiddlewareFactory  (function)
      Factory function for creating middleware factories Use this when your
      middleware needs configuration/input parameters
      example — pikku doc pikkuMiddlewareFactory

  requireOrigin  (function)
      Rejects a request with a 403 unless its `Origin` is this app's own or
      explicitly allowed.
      1 keys — pikku doc requireOrigin

  Load the pikku-middleware skill before writing this if you need how rather than what.

#pikku/secrets — enhance it

  Secrets a function can use without ever holding, declared here and resolved by
  the secrets service at runtime.

  CredentialsMap  (type)
      Every secret this project declares with `defineSecret`, keyed by name. It
      is what gives `secrets.getSecret('NAME')` a real type.

  defineSecret  (function)
      Declares a secret this project needs, with the shape of its value. The CLI
      collects every declaration into `CredentialsMap`, which is what makes
      `secrets.getSecret('NAME')` return the right type instead of `unknown`.
      10 keys — pikku doc defineSecret

  TypedSecretService  (class)
      The `secrets` service as this project sees it: `getSecret('NAME')`
      resolves the value's type from `CredentialsMap` instead of returning
      `unknown`.
      12 keys — pikku doc TypedSecretService

  Load the pikku-services skill before writing this if you need how rather than what.

@pikku/core/trace — enhance it

  Spans: the function runner records one per call when a runtime injects a
  `tracer`; `NOOP_TRACER` is the default that records nothing.

  NOOP_TRACER  (const)
      The tracer used when none is injected: `startSpan` returns one shared
      inert span.
      Tracer

  No skill teaches this door — what is above is the whole of it.

#pikku/utils — enhance it

  Small helpers a function body reaches for, such as `parseJson`, which turns
  text or bytes into JSON or refuses with a 400.

  parseJson  (function)
      `JSON.parse` of text or UTF-8 bytes, refusing anything that is not JSON
      with a 400 rather than a 500.
      example — pikku doc parseJson

  No skill teaches this door — what is above is the whole of it.

#pikku/variables — enhance it

  Configuration a function reads through the variables service, declared once so
  a deployment can be checked for what it is missing.

  defineVariable  (function)
      Declares an environment variable this project needs, with the shape of its
      value. The CLI collects every declaration into `VariablesMap`, which is
      what makes `variables.get('NAME')` return the right type instead of
      `unknown`.
      7 keys — pikku doc defineVariable

  TypedVariablesService  (class)
      The `variables` service as this project sees it: `get('NAME')` resolves
      the value's type from `VariablesMap` instead of returning `unknown`.
      12 keys — pikku doc TypedVariablesService

  VariablesMap  (interface)
      Every variable this project declares with `defineVariable`, keyed by name.
      It is what gives `variables.get('NAME')` a real type.

  Load the pikku-services skill before writing this if you need how rather than what.

#pikku/channel — wire it up

  Wires a function to a websocket channel, its message routes and its pub/sub
  topics.

  defineChannelRoutes  (function)
      Type-safe helper for defining channel message routes that can be composed.
      Returns the routes record as-is for use with wireChannel's
      onMessageWiring.
      example — pikku doc defineChannelRoutes

  pikkuChannelConnectionFunc  (function)
      Creates a function that handles WebSocket channel connections. Called when
      a client connects to a channel.
      example — pikku doc pikkuChannelConnectionFunc

  pikkuChannelDisconnectionFunc  (function)
      Creates a function that handles WebSocket channel disconnections. Called
      when a client disconnects from a channel.
      example — pikku doc pikkuChannelDisconnectionFunc

  pikkuChannelFunc  (function)
      Creates a function that handles WebSocket channel messages. Called when a
      message is received on a channel.
      example — pikku doc pikkuChannelFunc

  wireChannel  (function)
      Registers a WebSocket channel with the Pikku framework.
      12 keys — pikku doc wireChannel

  Load the pikku-wiring skill before writing this if you need how rather than what.

#pikku/cli — wire it up

  Wires a function as a command, with its flags and arguments derived from the
  function input.

  defineCLICommands  (function)
      Type-safe helper for defining CLI commands that can be composed and spread
      into wireCLI.
      example — pikku doc defineCLICommands

  pikkuCLICommand  (function)
      Creates a CLI command definition with automatic option inference from the
      function's input type. This allows TypeScript to automatically derive CLI
      options from the function signature.
      12 keys — pikku doc pikkuCLICommand

  pikkuCLIRender  (function)
      Creates a type-safe CLI renderer with access to your application's
      singleton services. The renderer receives the full singleton services and
      output data to format and display results.
      example — pikku doc pikkuCLIRender

  wireCLI  (function)
      Registers a CLI application with the Pikku framework. Creates command-line
      interfaces with type-safe commands and options.
      10 keys — pikku doc wireCLI

  Load the pikku-wiring skill before writing this if you need how rather than what.

@pikku/core/services — wire it up

  Sends mail through the `emailService` service. Templated emails are React
  components in a `packages/emails` package built with `@pikku/react-email`,
  rendered by the service when it sends.

  EmailAttachment  (interface)
      A file attached to an email, or embedded inline and referenced from the
      HTML by `contentId`.

  EmailService  (interface)
      Sends email through a provider (Resend, SES, SMTP, or {@link *
      LocalEmailService} in development), provided as the `emailService`
      singleton service.

  SendEmailResult  (interface)
      The provider's id for the sent message, when it returns one.

  No skill teaches this door — what is above is the whole of it.

@pikku/core/channel — wire it up

  Publish to the subscribers of a topic through the `eventHub` service; a
  `pikkuSubscribeFunc` decides who subscribes.

  EventHubPublisher  (interface)
      What `services.eventHub` is: publish and nothing else.

  No skill teaches this door — what is above is the whole of it.

#pikku/gateway — wire it up

  Wires a function behind a gateway that receives requests on behalf of another
  system.

  GatewayAdapter  (interface)
      What a gateway integration implements: parse an incoming event into a
      message, send one back, and open and close the connection.
      6 keys — pikku doc GatewayAdapter

  GatewayInboundMessage  (interface)
      One message arriving from a gateway, normalised: who sent it, in which
      conversation, and what they said.
      5 keys — pikku doc GatewayInboundMessage

  GatewayOutboundMessage  (interface)
      One message to send back through a gateway — plain text, or the provider's
      own rich content.
      3 keys — pikku doc GatewayOutboundMessage

  GatewayTransportType  (type)
      'webhook' the platform POSTs to us, 'websocket' the client connects to us,
      'listener' no route at all.

  GatewayWiring  (type)
      Type definition for gateway wirings. Declares a gateway name, its
      transport and its target pikku function.
      13 keys — pikku doc GatewayWiring

  PikkuGatewayAdapterFactory  (type)
      Builds a {@link GatewayAdapter} from your application's services. The core
      factory type is handed `CoreSingletonServices`; this one receives the
      services your project actually registered.

  WebhookVerificationResult  (type)
      What a gateway's `verifyWebhook` returns — verified, with the response the
      provider expects back, or not.
      1 keys — pikku doc WebhookVerificationResult

  wireGateway  (function)
      Registers a gateway with the Pikku framework. Runs everywhere — inspector
      extracts at build time.
      13 keys — pikku doc wireGateway

  Load the pikku-wiring skill before writing this if you need how rather than what.

#pikku/http — wire it up

  Wires a function to an HTTP route, with the path parameters checked against
  the function input.

  defineHTTPRoutes  (function)
      Type-safe helper for defining route contracts that can be composed.
      example — pikku doc defineHTTPRoutes

  wireHTTP  (function)
      Registers an HTTP wiring with the Pikku framework.
      12 keys — pikku doc wireHTTP

  wireHTTPRoutes  (function)
      Wires multiple HTTP routes from a nested map or array configuration.
      example — pikku doc wireHTTPRoutes

  Load the pikku-wiring skill before writing this if you need how rather than what.

#pikku/mcp — wire it up

  Wires a function as an MCP tool, resource or prompt for a model to call.

  pikkuMCPPromptFunc  (function)
      Creates a function for handling MCP prompt requests. These functions
      generate prompt templates for AI models.
      example — pikku doc pikkuMCPPromptFunc

  pikkuMCPResourceFunc  (function)
      Creates a function for handling MCP resource requests. These functions
      provide data that AI models can access.
      example — pikku doc pikkuMCPResourceFunc

  pikkuMCPToolFunc  (function)
      Creates a function for handling MCP tool invocations. These functions
      perform actions that AI models can request.
      example — pikku doc pikkuMCPToolFunc

  wireMCPPrompt  (function)
      Registers an MCP prompt with the Pikku framework. Prompts provide
      templates that AI models can use.
      7 keys — pikku doc wireMCPPrompt

  wireMCPResource  (function)
      Registers an MCP resource with the Pikku framework. Resources provide data
      that AI models can access.
      11 keys — pikku doc wireMCPResource

  Load the pikku-wiring skill before writing this if you need how rather than what.

@pikku/core/addon — wire it up

  An addon package ships its screens with `definePlugin`; a host mounts them
  with `wireAddon({ ui: true })`.

  definePlugin  (function)
      Declares the screens and nav an addon brings to Pikku Studio. Read
      statically by `pikku all`, so every field must be a literal. Titles are
      message keys in the addon's own catalog, `messages/{locale}.json`: a key
      missing from `messages/en.json` fails the build.
      example — pikku doc definePlugin

  Load the pikku-addon skill before writing this if you need how rather than what.

#pikku/queue — wire it up

  Wires a function as a queue worker, so a job on the queue runs the same
  handler an HTTP route would.

  wireQueueWorker  (function)
      Registers a queue worker with the Pikku framework. Workers process
      background jobs from queues.
      6 keys — pikku doc wireQueueWorker

  Load the pikku-wiring skill before writing this if you need how rather than what.

@pikku/react — wire it up

  Calls the backend from React screens: `createPikku` and `PikkuProvider` set it
  up, and these hooks reach the client. Typed data hooks are generated into the
  `reactQueryFile` set in pikku.config.json, not exported here: `usePikkuQuery`,
  `usePikkuMutation`, `usePikkuInfiniteQuery`, and `usePikkuQueryStub` and
  `usePikkuMutationStub` for a backend not written yet.

  AnalyticsClient  (interface)
      AnalyticsClient<TEvent>

  AppI18n  (interface)
      AppI18n<M, L>

  asI18n  (function)
      Escape hatch for strings that arrive from outside i18n: server errors,
      user-typed names, file names, anything the app did not write itself. It
      takes a variable that already holds such a value (`name`, `project.name`,
      `a?.b`), never copy: a literal branded here skips the message catalogue,
      so it would ship untranslated while looking translated. Own copy belongs
      in a message key, `m.<key>()`.
      <S extends string>(s: string extends S ? S : never) => I18nString

  asI18nStub  (function)
      Fixture-marker twin of `asI18n`, for made-up sample content whose English
      we wrote ourselves: the names, notes and labels of a prototype's mock
      data, before there is a backend or a message key for them. It takes a
      literal on purpose (`asI18n` rejects literals) and brands it as
      `I18nString` so the fixture can feed gated props, and so the literal lives
      once, in the fixture, instead of being wrapped at every use site.
      (s: string) => I18nString

  BrandedMessages  (type)
      A Paraglide message namespace with every message function returning
      `I18nString`.
      BrandedMessages<T>

  brandMessages  (function)
      Wrap a compiled Paraglide namespace (`import { m } from
      '../paraglide/messages.js'`) so every message returns the branded
      `I18nString` the `@pikku/react` gate accepts, passing each rendered string
      through `mask`. `mask` is how i18n-debug mode blocks out translated text.
      pikku doc brandMessages

  completeMessages  (function)
      Identity at runtime. Its job is the annotation:
      `completeMessages<CompleteMessages<M>>({...})` checks the literal against
      the full type, so a host that forgets a key (or adds one that does not
      exist) fails to compile instead of silently showing English. A plain
      `const x: Partial<M>` would accept the gap.
      <M>(map: M) => M

  CompleteMessages  (type)
      What a host passes when it must cover every key (a missing one fails to
      compile).
      M

  createAnalytics  (function)
      A buffered, beacon-based product-analytics client typed against the app's
      event union.
      pikku doc createAnalytics

  CreateAnalyticsOptions  (interface)

  createAppI18n  (function)
      Everything an app's `i18n/` folder used to hold, from the three things
      only the app has: its compiled Paraglide output and its `active.json`.
      <M extends object, L extends string>(options: CreateAppI18nOptions<M, L>) => AppI18n<M, L>

  CreateAppI18nOptions  (interface)
      CreateAppI18nOptions<M, L>

  createFeatureFlags  (function)
      The caller's feature flags, fetched once and read from memory after.
      pikku doc createFeatureFlags

  CreateFeatureFlagsOptions  (interface)
      CreateFeatureFlagsOptions<Name>

  createLocaleStore  (function)
      The reactive locale store every Pikku frontend was writing by hand.
      <L extends string>(options: CreateLocaleStoreOptions<L>) => LocaleStore<L>

  CreateLocaleStoreOptions  (interface)
      CreateLocaleStoreOptions<L>

  createMessages  (function)
      Make a typed message set for one library. Everything is derived from
      `defaults`, and the context is created here, per call, so two libraries
      using this never share one.
      pikku doc createMessages

  createPikku  (function)
      4 keys — pikku doc createPikku

  CreatePikkuOptions  (type)
      4 keys — pikku doc CreatePikkuOptions

  FeatureFlagClient  (interface)
      FeatureFlagClient<Name>

  fitWithin  (function)
      The scale arithmetic, split out because it is the only part worth testing
      and the only part that runs without a DOM.
      (width: number, height: number, maxEdge: number) => { width: number; height: number; }

  I18nNode  (type)
      Drop-in for `ReactNode` in props that should carry translated text:
      anything `ReactNode` allows, EXCEPT a bare, unbranded `string`.

  I18nString  (type)
      A string that has been through i18n. Structurally identical to Paraglide
      JS's `LocalizedString` (`string & { readonly __brand: 'LocalizedString'
      }`), so a Paraglide `m()` message satisfies this brand — and the
      template's `I18nNode` gate — natively, with no wrapper. Also produced by
      `t()` / `asI18n()`. Compile-time brand only: at runtime this is just a
      string.

  LocaleStore  (interface)
      LocaleStore<L>

  mergeMessages  (function)
      Merge a host's subset over the defaults; same object back when there is
      nothing to merge.
      <M extends object>(defaults: M, messages?: Partial<M>) => M

  MessageDefaults  (type)
      The shape a library author writes its words in: one plain-English function
      per key, taking a single params object when the sentence has a hole in it.
      Plain `string` returns are fine here — this is the one place bare English
      is allowed to live.

  MessagesInput  (type)
      What a caller may pass: any subset, the rest falls back to English.
      Partial<M>

  MessagesOf  (type)
      What a host must supply, derived only from the author's `defaults`: same
      keys, same parameter types, but every function returns `I18nString`. A
      Paraglide `m.x()` already returns that brand, so it fits as is; a
      hand-written plain string does not, which keeps untranslated text out of a
      host's map.
      MessagesOf<D>

  OnlyPunct  (type)
      `S` itself when it is a non-empty literal made only of `SepChar`s,
      otherwise `never`. Plain `string` and templates with a substitution
      resolve to `never`.
      OnlyPunct<S>

  OpenPhotoPickerOptions  (type)

  ParaglideRuntime  (interface)
      The slice of Paraglide's compiled `runtime.js` the app i18n reads.
      ParaglideRuntime<L>

  PikkuAgent  (type)
      What `usePikkuAgent` hands back for one agent.
      PikkuAgent<Output>

  PikkuAgentName  (type)
      An agent's export name, as the app's generated types know them.
      string

  PikkuAgentRegistry  (interface)
      The app's agents, by export name, with each one's output. Empty here: the
      generated React Query file (`clientFiles.reactQueryFile`) fills it in,
      which is what makes `usePikkuAgent` refuse a name that is not an agent and
      type each agent's `result`.

  PikkuInstance  (type)
      PikkuInstance<Fetch, RPC, Realtime>

  PikkuProvider  (function)
      ({ pikku, children, }: { pikku: PikkuInstance; children: ReactNode; }) => React.JSX.Element

  PreparedImage  (type)
      An image that has been decoded, downscaled and re-encoded in the browser,
      ready to be sent somewhere that charges by the byte.

  PreparedImageType  (type)

  prepareImage  (function)
      Downscale and re-encode an image file entirely in the browser.
      (file: File, options?: PrepareImageOptions) => Promise<PreparedImage>

  PrepareImageOptions  (type)

  sep  (function)
      A neutral separator between pieces that are already translated:
      `{m.a()}{sep(' · ')}{m.b()}`, `{sep(' / ')}`, `{sep('—')}`, `{sep(' ')}`
      between two inline elements. It brands the literal as `I18nString` so the
      DOM-types gate (`@pikku/react/i18n-jsx`) accepts it, without a catalogue
      key for something that is not copy.
      <S extends string>(s: S & OnlyPunct<S>) => I18nString

  SepChar  (type)
      The characters `sep` accepts: whitespace, punctuation and symbols that
      read the same in every language. No letters, no digits. Space, no-break
      space (U+00A0), narrow no-break space (U+202F), thin space (U+2009), then
      `. , : ; ! ? · • – — - / \ | ( ) [ ] { } < > « » “ ” ‘ ’ " ' & + = * # @ %
      ~ ^ _`, the arrows `→ ← ↑ ↓`, `…`, `✓ ✕ ×` and the currency signs `€ $ £`.
      `pikku validate` is looser on purpose: it only rejects letters and digits.

  useFeatureFlag  (function)
      Whether to render one feature, re-rendering when the map arrives or
      changes.
      example — pikku doc useFeatureFlag

  usePhotoCapture  (function)
      Take or choose a photo, downscaled and base64-encoded, with no markup to
      write.
      (options?: UsePhotoCaptureOptions) => UsePhotoCaptureResult

  UsePhotoCaptureOptions  (type)

  UsePhotoCaptureResult  (type)

  usePikkuAgent  (function)
      Runs an agent from a screen. `agentName` is the agent's export, not its
      `name` field; with the generated React Query file in the app, any other
      name is a type error. `stream(input, { signal? })` is an async iterable of
      the run's AG-UI events: read it with `for await`. `TEXT_MESSAGE_CONTENT`
      carries the reply as `delta`s, a `CUSTOM` event named
      `pikku:approval-request` asks for an approval (`value` has `runId`,
      `toolCallId`, `toolName`, `args`, `reason`) and is followed by the end of
      that stream, and `RUN_FINISHED` is the last event, with `usage`. A
      `RUN_ERROR` from the server throws a `PikkuAgentStreamError`, and aborting
      `signal` ends the request. `run(input)` waits for the whole reply and
      resolves to `{ runId, result, usage }`; when a tool with
      `approvalRequired` is reached it resolves with `status: 'suspended'` and
      `pendingApprovals` instead. `approve({ runId, approvals: [{ toolCallId,
      approved }] })` answers either kind of request, carries the run on, and
      resolves like `run`. Memory: send the same `threadId` every turn and the
      agent reads that thread's last 20 stored messages (`memory.lastMessages`),
      so make one id per conversation and keep it (state, URL or localStorage)
      to continue it on a later visit. This needs the `agentStorage` service and
      a signed-in user: signed out, each call gets a new owner and the second
      turn is refused. `resourceId` is any stable label; the server files it
      under the session's user. To show earlier messages,
      `usePikkuQuery('getAgentThreadMessages', { threadId })` returns the stored
      `AgentMessage[]` in order: render `role` `'user'` and `'assistant'` and
      their `content`, a string or `{ type: 'text', text }` parts. It refuses a
      thread with no turns yet, so enable it after the first reply.
      `getAgentThreads` lists the user's threads and `deleteAgentThread` removes
      one; all three come with `scaffold.agent` in pikku.config.json.
      example — pikku doc usePikkuAgent

  usePikkuAnalytics  (function)
      The product-analytics client from the provider. `.event(name, props)`
      buffers one declared event for `POST /analytics`; nothing identifying goes
      in the props, since the ingest stamps who it was from the session. For an
      outcome the server already knows, record it in the function with
      `analytics.record` rather than from a screen: a beacon can be blocked, a
      function cannot.
      example — pikku doc usePikkuAnalytics

  usePikkuFeatureFlags  (function)
      The whole flag client from the provider, for `all()`, `ready` and
      `refresh()`. To read one flag use `useFeatureFlag`. The map is fetched
      once, so call `refresh()` when the session changes: a flag turned off
      reaches a page that is already open only then, or on its next load. The
      server gate is immediate.
      <Name extends string = string>() => FeatureFlagClient<Name>

  usePikkuFetch  (function)
      <Fetch extends CorePikkuFetch = CorePikkuFetch>() => Fetch

  usePikkuRealtime  (function)
      Returns the realtime client wired by `createPikku(...)`. Throws if the
      provider wasn't given a realtime instance — pass the `PikkuRealtime` class
      as the third argument to `createPikku` when constructing the instance.
      <Realtime = any>() => Realtime

  usePikkuRPC  (function)
      <RPC = any>() => RPC

  usePikkuWorkflow  (function)
      pikku doc usePikkuWorkflow

  Load the pikku-build skill before writing this if you need how rather than what.

#pikku/scheduler — wire it up

  Wires a function to a cron expression to run it on a schedule.

  wireScheduler  (function)
      Registers a scheduled task with the Pikku framework. Tasks run based on
      cron expressions and are sessionless.
      5 keys — pikku doc wireScheduler

  Load the pikku-wiring skill before writing this if you need how rather than what.

#pikku/trigger — wire it up

  Wires a function to an event a source emits, rather than to a caller that asks
  for it.

  pikkuTriggerFunc  (function)
      Creates a trigger function configuration. Use this to define trigger
      functions that set up subscriptions.
      example — pikku doc pikkuTriggerFunc

  pikkuWebhookReceive  (function)
      A webhook source's `receive`: reads the request into events, or answers a
      handshake through `http.response`. It is public (`auth: false`) and only
      its source's route runs it, so it is never callable as an RPC. Signatures
      are the source's `verify`.
      example — pikku doc pikkuWebhookReceive

  wireTrigger  (function)
      Registers a trigger with the Pikku framework. Declares a trigger name and
      its target pikku function. Runs everywhere — inspector extracts at build
      time.
      4 keys — pikku doc wireTrigger

  wireTriggerSource  (function)
      Registers a trigger source with the Pikku framework. Provides the
      subscription function and input data. Only imported in the trigger worker
      process.
      example — pikku doc wireTriggerSource

  wireTriggerWebhookSource  (function)
      Receives a provider's webhooks as trigger events. Pikku mounts an open
      route at `route` (default `/webhooks/<name>`) that runs `receive`,
      validates each event against `events`, and queues it for the trigger named
      `<name>:<event>`. `check`, `setup` and `teardown` register the route with
      the provider at deploy, via `pikku webhooks`.
      6 keys — pikku doc wireTriggerWebhookSource

  Load the pikku-wiring skill before writing this if you need how rather than what.

@pikku/core/webhook — wire it up

  Declares an outgoing webhook and delivers it through `TypedWebhookService`.

  defineOutgoingWebhook  (function)
      Declares an outgoing webhook event and its payload schema. Returns the
      definition unchanged.
      pikku doc defineOutgoingWebhook

  TypedWebhookService  (interface)
      A `WebhookService` whose `send` checks `data` against the payload of the
      named event. An app's generated types supply the event-to-payload map.
      TypedWebhookService<TMap>

  No skill teaches this door — what is above is the whole of it.

#pikku/auth — guard it

  Who may call a function, and what the call is made with: permissions that see
  the request, auth gates that run before it, and the credentials a function
  borrows rather than holds.

  addGlobalPermission  (function)
      Wire-agnostic global permissions. Runs at the top of every wiring's
      permission resolution — before wire-, tag-, and function-level entries.
      example — pikku doc addGlobalPermission

  defineCredential  (function)
      Declares a credential. The body is a no-op that tree-shakes away — the CLI
      reads the call by AST, so the declaration must be a top-level literal.
      `type: 'wire'` is per-user, `type: 'singleton'` is platform-wide.
      7 keys — pikku doc defineCredential

  pikkuAuth  (function)
      Factory function for creating auth-only permissions with tree-shaking
      support. Auth permissions only receive services and session (no request
      data), making them evaluable before request data is available.
      example — pikku doc pikkuAuth

  pikkuBetterAuth  (function)
      Builds this project's Better Auth instance. The factory is handed the
      singleton services, with typed `secrets` and `variables`, and is called
      lazily so config and secrets are resolved before auth is constructed.
      Functions reach it as `services.auth`, which is also how one invites a
      user (second example).
      example — pikku doc pikkuBetterAuth

  pikkuPermission  (function)
      Factory function for creating permissions with tree-shaking support.
      Supports both direct function and configuration object syntax.
      example — pikku doc pikkuPermission

  PikkuPermission  (type)
      Type-safe API permission definition that integrates with your
      application's session type. Use this to define authorization logic for
      your API endpoints.
      PikkuPermission<In, RequiredServices>

  pikkuPermissionFactory  (function)
      Factory function for creating permission factories Use this when your
      permission needs configuration/input parameters. `skipWithoutSession` goes
      on the pikkuPermission or pikkuAuth it returns.
      example — pikku doc pikkuPermissionFactory

  Load the pikku-auth skill before writing this if you need how rather than what.

#pikku/scopes — guard it

  The scopes a caller can hold and the roles that grant them, gating a call
  outside the permission pool.

  DeclaredFlag  (type)
      A declared flag, ready to sync into a flag store.
      3 keys — pikku doc DeclaredFlag

  declareScopes  (function)
      Declares scopes by id without describing them, so an app can grant a scope
      (`defineSystemRole`, a function's `scopes`) whose full tree belongs to an
      addon it has not wired. `wireAddon({ scopes })` does not declare anything:
      it only requires the scope of the addon's functions, and the tree itself
      arrives with the addon's metadata. Declaring by id lets an app grant
      `admin:users:list` without wiring `@pikku/addon-admin`, which would
      otherwise be the only way to make that grant valid.
      example — pikku doc declareScopes

  defineFeatureFlags  (function)
      No-op function for declaring feature flags. This exists purely for
      TypeScript type checking and will be tree-shaken. The CLI extracts
      metadata via AST parsing and generates a `FeatureFlagName` union, so
      `flags.calList` is a compile error rather than a silent `false`.
      example — pikku doc defineFeatureFlags

  defineScope  (function)
      Declares scopes. The body is a no-op that tree-shakes away — the CLI reads
      the call by AST and generates a `ScopeId` union, so a function referencing
      an undeclared scope fails the build.
      example — pikku doc defineScope

  defineSystemRole  (function)
      No-op function for declaring system roles. This exists purely for
      TypeScript type checking and will be tree-shaken. The CLI extracts
      metadata via AST parsing and generates a `SystemRoleName` union, so a
      virtual user naming an undeclared role fails the build.
      example — pikku doc defineSystemRole

  defineVirtualUsers  (function)
      Declare the people who use this application.
      example — pikku doc defineVirtualUsers

  FeatureFlagName  (type)
      Every feature flag declared in this application.
      never

  hasScopes  (function)
      The non-throwing counterpart to {@link verifyScopes}, for deciding rather
      than enforcing. Fails closed; an empty `required` is satisfied by
      anything.
      example — pikku doc hasScopes

  VIRTUAL_USER_LIST  (const)
      The same virtual users as a list, for iterating over them.
      VirtualUserMeta[]

  VIRTUAL_USERS  (const)
      Declared virtual users, keyed by id. Read by the console and `pikku
      virtual-user`.
      VirtualUsersMeta

  Load the pikku-auth skill before writing this if you need how rather than what.

#pikku/agent — orchestrate it

  Defines an AI agent, the tools it may call and the scorers that judge what it
  did. `model` is `provider/model` or an alias from the `models` table in
  pikku.config.json. Threads and messages live in the `agentStorage` service,
  in-flight run state in `agentRunState`, and `agentRunService` reads them back.
  `pikku doc agents` is the whole recipe: tools, agent, how it is reached,
  approval, permissions, guardrails.

  agent  (function)
      A ready-made function that runs the named agent once and returns its
      result — wire it straight to a route when you need no logic around the
      run.
      example — pikku doc agent

  agentApprove  (function)
      A ready-made function that answers every pending approval for a run at
      once. Only runs of the agent named here are accepted: a run that belongs
      to any other agent is refused with a 403, even when the caller owns it.
      example — pikku doc agentApprove

  AgentInput  (interface)
      What a caller sends to run an agent. `resourceId` is partitioned under the
      session principal before use, so it cannot address another user's threads.
      7 keys — pikku doc AgentInput

  agentResume  (function)
      A ready-made function that answers one pending tool approval, letting a
      run that paused for a human carry on.
      example — pikku doc agentResume

  agentStream  (function)
      The streaming counterpart of `agent`: wire it to a channel to send tokens
      and tool calls as they happen instead of waiting for the run to finish.
      example — pikku doc agentStream

  AgentStreamEvent  (type)
      An event a streamed agent run sends: step starts, text and reasoning
      deltas, tool calls and results, approval and credential requests, usage,
      errors and `done`.
      1 keys — pikku doc AgentStreamEvent

  pikkuAgent  (function)
      Declares an agent: the model, the prompt, the tools it may call and the
      shape of what it returns. Wire it like any other function.
      25 keys — pikku doc pikkuAgent

  pikkuAgentJudge  (function)
      Declares a scorer that grades an agent run with another model, for the
      qualities a programmatic check cannot express.
      8 keys — pikku doc pikkuAgentJudge

  pikkuAgentScorer  (function)
      Declares a scorer that grades an agent run programmatically — a function
      over the run's input and output returning a score.
      5 keys — pikku doc pikkuAgentScorer

  Load the pikku-agent skill before writing this if you need how rather than what.

#pikku/workflow — orchestrate it

  Composes functions into a durable workflow whose steps survive a restart and
  retry on their own. A trigger starts one from a function with
  `rpc.startWorkflow(name, input)`, which returns `{ runId }` without waiting.
  `workflow.approval(reason, { schema })` holds a run for a human:
  `workflowService.approveStep(runId, reason, decision, session)` answers it,
  and a no is an answer in `decision`, not a cancellation. `pikku doc
  WorkflowApprovalOptions` shows that, and `pikku doc WorkflowRunService` how to
  find the runs waiting.

  ApprovalOutcome  (type)
      The result of an approval gate. A union rather than a throw so that
      callers must handle the deadline case, and so "skip it and carry on" stays
      trivial. `decided` means a human answered — whether that answer was yes or
      no is carried in `data` and is the application's business, not the
      framework's.
      1 keys — pikku doc ApprovalOutcome

  PikkuFunctionWorkflow  (type)
      The shape of a workflow's body — services, input, and the workflow wire.
      PikkuFunctionWorkflow<In, Out>

  pikkuWorkflowComplexFunc  (function)
      Declares a workflow whose control flow the DSL cannot express - a loop
      whose bound is only known at runtime, or branching that rejoins. An escape
      hatch: reach for `pikkuWorkflowFunc` unless the shape genuinely needs
      this.
      example — pikku doc pikkuWorkflowComplexFunc

  pikkuWorkflowFunc  (function)
      Declares a workflow: the DSL form, where each step is awaited in order and
      the runner persists progress between them so a restart resumes rather than
      replays. The default choice for a workflow. Every `const` and `let` must
      sit at the top level of the body (PKU641): declare it there and assign
      inside the block. `forEach`, `reduce`, a bare `map` and ternaries are
      PKU641 too: use if/else, for..of or `Promise.all(items.map(...))`. No
      try/catch around steps: declare `compensate` on the function.
      example — pikku doc pikkuWorkflowFunc

  pikkuWorkflowGraph  (function)
      Declares a workflow as an explicit node graph, for a genuine cyclic
      dependency or a Node-only import the DSL cannot carry. The last resort of
      the three.
      9 keys — pikku doc pikkuWorkflowGraph

  TypedWorkflow  (interface)
      The wire a workflow body is handed: `do` to run one step durably, plus
      sleeping, waiting for a signal and asking for approval.
      10 keys — pikku doc TypedWorkflow

  WorkflowApprovalOptions  (interface)
      Options for workflow.approval(). The run waits until
      `workflowService.approveStep(runId, reason, decision, session)` answers
      the gate; a no is a `decision` too, so there is no separate decline.
      4 keys — pikku doc WorkflowApprovalOptions

  WorkflowCancelledException  (class)
      Thrown inside a workflow step when the run has been cancelled, so the step
      stops rather than finishing work nobody wants.
      2 keys — pikku doc WorkflowCancelledException

  WorkflowRunService  (interface)
      Read and delete access to stored workflow runs, for consoles and status
      routes. It applies no ownership check of its own: callers that expose it
      to users check with `assertWorkflowRunOwner` first. Each step from
      `getRunSteps` has a `status`: `pending`, `running`, `scheduled`,
      `succeeded`, `failed`, `suspended`.
      7 keys — pikku doc WorkflowRunService

  WorkflowStepOptions  (interface)
      Workflow step options
      5 keys — pikku doc WorkflowStepOptions

  Load the pikku-workflow skill before writing this if you need how rather than what.

#pikku/scenarios — test it

  Drives features and scenarios against a real running server, in the vocabulary
  a user would use.

  createCookieJar  (function)
      A cookie store for a virtual user's session, so a request that signs in
      leaves the session cookie behind for the requests after it.
      example — pikku doc createCookieJar

  pikkuAddonScenarioStep  (function)
      A step in which a third-party system acts — "Given Stripe's webhook
      arrives", "When Mailgun bounces it".
      example — pikku doc pikkuAddonScenarioStep

  PikkuBrowserWire  (interface)
      One virtual user's browser session, handed to a step as `wire.browser`.
      3 keys — pikku doc PikkuBrowserWire

  pikkuFeature  (function)
      A feature: an ordered group of scenarios, mirroring gherkin's Feature ↔
      Scenario structure. Scenarios are referenced by imported identifier, so a
      renamed or deleted scenario is a compile error rather than a silent skip.
      example — pikku doc pikkuFeature

  PikkuFeatureEntry  (type)
      One entry in a feature's `scenarios` list, validated against itself: a
      bare scenario, or a scenario paired with the input to run it with. The
      paired form is gherkin's `Examples:` written as an ordinary loop.
      PikkuFeatureEntry<Entry>

  PikkuFunctionScenario  (type)
      `Ctx` types `scenario.context`, defaulting to the body's own output. A
      hook returns void but shares the scenario's context, so it passes that
      scenario's output here instead.
      PikkuFunctionScenario<In, Out, Ctx>

  PikkuFunctionScenarioStep  (type)
      One surface's implementation of a step.
      PikkuFunctionScenarioStep<In, Out, Surface, HasVirtualUser>

  pikkuPlatformScenarioStep  (function)
      A step in which the app acts on itself — "Given the platform has expired
      the trial".
      example — pikku doc pikkuPlatformScenarioStep

  pikkuScenario  (function)
      A scenario: a complex workflow that drives the app the way users do. Steps
      run as virtual users over the REAL transport — `scenario.do(step, rpc,
      data, { virtualUser: virtualUsers.yasser })` — so flows double as e2e
      tests and staged/production health checks (no state reset; scope what you
      create).
      example — pikku doc pikkuScenario

  pikkuScenarioHook  (function)
      Declares a scenario hook. Returns the function verbatim — a hook is never
      registered, so this exists purely to give an inline hook a call site to be
      contextually typed from, the way every other pikku primitive is.
      example — pikku doc pikkuScenarioHook

  PikkuScenarioHook  (type)
      A scenario lifecycle hook: the scenario's own `(services, data, wire)`
      signature with its result discarded. `OutputSchema` types
      `scenario.context` while the return type stays `void`.
      PikkuScenarioHook<InputSchema, OutputSchema>

  PikkuScenarioRef  (type)
      A scenario as a feature references it. Any `pikkuScenario` export is
      assignable; `In` is recovered from it so the paired form's `data` is
      checked against that scenario's own input.
      30 keys — pikku doc PikkuScenarioRef

  pikkuScenarioStep  (function)
      A named, reusable scenario step, declaring one implementation per surface
      an virtual user can drive it through.
      example — pikku doc pikkuScenarioStep

  pollUntil  (function)
      Retries an assertion until it passes or the timeout runs out — for the
      eventually-consistent parts of a scenario (a queued job, a projection).
      example — pikku doc pollUntil

  postScenarioJson  (function)
      POST JSON somewhere and report what came back, without throwing on a
      4xx/5xx.
      example — pikku doc postScenarioJson

  readVirtualUserHttpResponse  (function)
      Drain a response into the shape a step can carry: the parsed body (an
      empty one counting as no body at all) alongside the text it was parsed
      from.
      example — pikku doc readVirtualUserHttpResponse

  requireScenarioEnv  (function)
      The environment the current scenario run targets, or a throw explaining
      that the run carries none. Use it in a step that needs the target's URLs.
      example — pikku doc requireScenarioEnv

  ScenarioJsonRequest  (interface)
      How to send one JSON request, for `postScenarioJson`.
      4 keys — pikku doc ScenarioJsonRequest

  ScenarioSurface  (type)
      How a virtual user drives the system for one step.

  TestIdSelector  (interface)
      How a browser step names an element.
      5 keys — pikku doc TestIdSelector

  TypedScenario  (type)
      `Out` types `scenario.context`.
      16 keys — pikku doc TypedScenario

  TypedScenarioSteps  (interface)
      The typed half of a scenario wire: `given`/`when`/`then`, narrowed to the
      names declared by `pikkuScenarioStep` in this project. `given` and `when`
      differ only in the prose the reporter renders; `then` additionally makes
      the step's bindings witnesses rather than alternatives.

  TypedVirtualUsers  (type)
      The virtual users this project declares, keyed by name — the `virtual
      users` a scenario step runs as.

  VirtualUserHttpResponse  (interface)
      What the transport answered, for a step that treats the status as data.
      4 keys — pikku doc VirtualUserHttpResponse

  Load the pikku-scenario skill before writing this if you need how rather than what.
