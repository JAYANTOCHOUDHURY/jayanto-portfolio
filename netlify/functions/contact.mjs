import { handleContact } from '../../server/contact.mjs'

export default function contact(request, context) {
  return handleContact(request, context.ip, process.env.GMAIL_APP_PASSWORD)
}

export const config = { path: '/api/contact' }
