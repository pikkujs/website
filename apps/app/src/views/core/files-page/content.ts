import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/core 0.12.166 (services/content-service, local-content, local-content-request-handler),
   @pikku/cli 0.12.221 (server/local-content-config, utils/content-buckets, commands/dev and serve),
   @pikku/aws-services 0.12.19, @pikku/backblaze 0.12.12 and @pikku/fetch 0.12.16, and by signing, uploading and
   reading files through LocalContent and its request handler. */

const DOCS = { to: '/docs/api/content-service', label: 'Read more about the content service' }

/** A photo of the cappuccino cups, from the shop's back office to the catalogue card. */
export const STORY: DeckItem[] = [
  { name: 'Name a bucket', title: 'Say where files may go', text: 'content.buckets lists every bucket the project has, and sizeLimit is the largest upload accepted. A bucket is a folder name you choose; the first write creates it.', snippet: 'cfg-fi-buckets', more: DOCS },
  { name: 'Grant it', title: 'Give the backend the buckets it uses', text: 'A backend reaches only the buckets it lists, and none when it lists none. The prefixes are the paths uploads and reads are served under.', snippet: 'cfg-fi-backend' },
  { name: 'Type it', title: 'The service is handed in', text: 'pikku dev and pikku serve create the content service and pass it to your services. Declaring it on SingletonServices with the generated ContentBucket type makes a bucket that is not listed a type error.', snippet: 'fi-service-type' },
  { name: 'Ask for a URL', title: 'A function hands out the upload URL', text: 'Only staff who hold catalogue:write may call it. It builds the key itself and asks for a signed upload URL. The photo never passes through the function.', snippet: 'fi-upload-url', focus: ["scopes: ['catalogue:write']", 'buildFileKey(', 'content.getUploadURL', "visibility: 'public'"], main: true, more: DOCS },
  { name: 'Pick the key', title: 'The server decides where bytes land', text: 'A folder per item, a random id, and the file’s own name only as a cleaned-up suffix. A key taken from the caller would let them choose the path.', snippet: 'fi-file-key' },
  { name: 'Upload', title: 'The browser sends the file straight to storage', text: 'uploadFile on the generated client sends the file as the request body to the signed URL, without the session: the signature is the permission. It throws if the upload fails.', snippet: 'fi-browser-upload', focus: ["invoke('requestItemPhotoUpload'", 'uploadFile(upload, photo, contentType)'] },
  { name: 'Save it', title: 'Keep the key, once the file is there', text: 'saveItemPhoto checks the key is under this item’s folder and is stored, then saves the photo’s URL on the item. A public file has a plain URL that does not expire.', snippet: 'fi-save', focus: ['listFilesByPrefix', 'getDownloadURL', ".set({ imageUrl"] },
  { name: 'Private files', title: 'Anything private is read through a link that expires', text: 'An invoice is private, the default. The function that hands out its link decides who may read it, so that is where the permission goes.', snippet: 'fi-private-url', focus: ['permissions:', 'expiresInSeconds: 300'] },
]

const CONFIG = 'config'
const METHODS = 'methods'
const STORES = 'stores'

const SET: DeckItem[] = [
  { group: CONFIG, name: 'content.buckets', title: 'Every bucket in the project', text: 'One path segment each: letters, digits, dot, dash and underscore. _public is reserved.', snippet: 'cfg-fi-buckets', focus: ['buckets'] },
  { group: CONFIG, name: 'content.sizeLimit', title: 'The largest upload', text: 'Written like 10mb or 500kb. Without it the limit is 1mb, and a larger upload gets a 413.', snippet: 'cfg-fi-size' },
  { group: CONFIG, name: 'backends.<name>.content', title: 'What one backend may use', text: 'Its buckets must be listed at the top level first. The generated ContentBucket type is made from this list.', snippet: 'cfg-fi-backend' },
  { group: CONFIG, name: 'uploadUrlPrefix · assetUrlPrefix', title: 'Where files are served', text: 'The paths pikku dev serves uploads and reads under. Without them they are /upload and /assets.', snippet: 'cfg-fi-prefixes' },
  { group: CONFIG, name: 'content.contentPath', title: 'Where files are kept on disk', text: 'Relative to the project. Without it, .pikku-runtime/content.', snippet: 'cfg-fi-path' },
  { group: METHODS, name: 'getUploadURL', title: 'A URL to send one file to', text: 'Returns the URL, the method (PUT unless it says POST), any headers to send, and the key. It stays valid for 15 minutes.', snippet: 'fi-upload-url', focus: ['content.getUploadURL'] },
  { group: METHODS, name: 'getDownloadURL', title: 'A URL to read one file', text: 'Signed and valid for an hour unless you set expiresInSeconds. For a public file, the plain URL.', snippet: 'fi-private-url', focus: ['getDownloadURL', 'expiresInSeconds'] },
  { group: METHODS, name: 'visibility', title: 'Public or private', text: 'private by default. They are two separate stores, so read a file with the visibility it was written with.', snippet: 'fi-save', focus: ["visibility: 'public'"] },
  { group: METHODS, name: 'writeFile', title: 'Store something the server made', text: 'Takes a stream. It returns false rather than throwing when the write fails.', snippet: 'fi-write', focus: ['content.writeFile', 'if (!saved)'] },
  { group: METHODS, name: 'readFileAsBuffer', title: 'The bytes, in a function', text: 'The whole file in memory. readFile gives you a stream instead.', snippet: 'fi-read', focus: ['readFileAsBuffer'] },
  { group: METHODS, name: 'listFilesByPrefix · deleteByPrefix', title: 'A folder at a time', text: 'List the keys under a prefix, or delete them and get the count back.', snippet: 'fi-delete', focus: ['listFilesByPrefix', 'deleteByPrefix'] },
  { group: STORES, name: 'on disk', title: 'pikku dev and pikku serve', text: 'Files are kept on disk under contentPath, and served and checked by the same process.', snippet: 'cfg-fi-path' },
  { group: STORES, name: 'S3Content', title: 'Amazon S3, signed by CloudFront', text: 'From @pikku/aws-services. Your buckets become prefixes in one S3 bucket, and URLs are signed with a CloudFront key pair. Keep the service the runtime passed in when there is one.', snippet: 'fi-s3', focus: ['new S3Content', 'keyPairId'], more: { to: '/docs/storage/aws-services', label: 'Read about the AWS services' } },
  { group: STORES, name: 'bun add', title: 'The S3 package', text: '@pikku/aws-services.', snippet: 'cmd-fi-s3' },
  { group: STORES, name: 'B2Content', title: 'Backblaze B2', text: 'From @pikku/backblaze. Buckets become prefixes in one B2 bucket; publicBucketId names a public one for public files.', snippet: 'fi-b2', focus: ['new B2Content'] },
  { group: STORES, name: 'bun add', title: 'The B2 package', text: '@pikku/backblaze.', snippet: 'cmd-fi-b2' },
]

export const SETTING_GROUPS = inGroups(SET, [
  [CONFIG, 'In pikku.config.json'],
  [METHODS, 'On the content service'],
  [STORES, 'Where the files live'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'getUploadURL checks neither the type nor the size. The function’s input is where you limit the type; the size is checked when the upload arrives, against sizeLimit.' },
  { text: 'pikku dev and pikku serve make a new signing key each time they start, so a URL signed before a restart stops working after it.' },
  { text: 'The bucket list is checked when the types are generated. The store on disk takes any bucket name you pass, so type the service with ContentBucket.' },
  { text: 'Public and private are separate. A read that leaves out visibility looks in the private store, and does not find a public file.' },
  { text: 'writeFile, copyFile and deleteFile return false when they fail. Check the result.' },
]
