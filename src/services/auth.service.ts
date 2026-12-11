import bcrypt from 'bcryptjs'
import { HttpError } from '@/lib/http'
import { hashToken, newSessionToken, sessionExpiry } from '@/lib/auth/tokens'
import { userRepo } from '@/repositories/user.repo'
import { sessionRepo } from '@/repositories/session.repo'
import type { LoginInput, RegisterInput } from '@/domain/validation'

const COST = 12
// Compared against when the email is unknown so response time does not reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', COST)

async function startSession(userId: string) {
  const token = newSessionToken()
  const expiresAt = sessionExpiry()
  await sessionRepo.create(userId, hashToken(token), expiresAt)
  return { token, expiresAt }
}

export const authService = {
  async register(input: RegisterInput) {
    if (await userRepo.findByEmail(input.email)) {
      throw new HttpError(409, 'An account with this email already exists')
    }
    const passwordHash = await bcrypt.hash(input.password, COST)
    const user = await userRepo.createStudent({ email: input.email, passwordHash, displayName: input.displayName })
    return { userId: user.id, ...(await startSession(user.id)) }
  },

  async login(input: LoginInput) {
    const user = await userRepo.findByEmail(input.email)
    const ok = await bcrypt.compare(input.password, user?.passwordHash ?? DUMMY_HASH)
    if (!user || !ok) throw new HttpError(401, 'Incorrect email or password')
    return { userId: user.id, ...(await startSession(user.id)) }
  },

  async logout(token: string) {
    await sessionRepo.deleteByHash(hashToken(token))
  },

  async userFromToken(token: string) {
    const session = await sessionRepo.findValid(hashToken(token))
    return session?.user ?? null
  },
}
