import crypto from 'crypto'

const cloud_name = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const cloudinary_api_key = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY
const cloudinary_api_secret = process.env.CLOUDINARY_API_SECRET

type generateSignatureParams = {
  publicId: string
  cloudinary_api_secret: string
  timestamp: number
  type: string
}

function generateSignature({
  publicId,
  timestamp,
  cloudinary_api_secret,
  type,
}: generateSignatureParams) {
  if (type === 'upload') {
    return `public_id=${publicId}&timestamp=${timestamp}&upload_preset=AasPaas${cloudinary_api_secret}`
  } else if (type === 'delete') {
    return `public_id=${publicId}&timestamp=${timestamp}${cloudinary_api_secret}`
  } else {
    return `public_id=${publicId}&timestamp=${timestamp}${cloudinary_api_secret}`
  }
}

function generateSHA1(data: string): string {
  const hash = crypto.createHash('sha1')
  hash.update(data)
  return hash.digest('hex')
}

export async function POST(req: Request) {
  const url = new URL(req.url)
  const type = url.searchParams.get('type')
  if (!type) {
    return new Response('Type is not defined', { status: 500 })
  }
  const { publicId } = await req.json()
  if (!publicId) {
    return new Response('publicId is not defined', { status: 400 })
  }
  const timestamp = Math.round(new Date().getTime() / 1000)

  if (!cloudinary_api_key || !cloud_name || !cloudinary_api_secret) {
    throw new Error('Cloudinary keys are not defined')
  }

  const signature = generateSHA1(
    generateSignature({ publicId, timestamp, cloudinary_api_secret, type })
  )

  return new Response(JSON.stringify({ signature, timestamp }), { status: 200 })
}
