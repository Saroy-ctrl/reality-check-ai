// src/utils/auth.js
// Firebase Authentication utilities

import {
  loginWithEmail,
  signupWithEmail,
  loginWithGoogle,
  logout,
  onAuthChange,
} from '../services/authService'

/**
 * Sign in with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} User object with uid and email
 */
export async function signInWithEmail(email, password) {
  try {
    const user = await loginWithEmail(email, password)
    return user
  } catch (error) {
    throw {
      code: error.code || 'auth/unknown-error',
      message: error.message || 'Failed to sign in with email',
    }
  }
}

/**
 * Sign in with Google OAuth
 * @returns {Promise<Object>} User object with uid and email
 */
export async function signInWithGoogle() {
  try {
    const user = await loginWithGoogle()
    return user
  } catch (error) {
    throw {
      code: error.code || 'auth/unknown-error',
      message: error.message || 'Failed to sign in with Google',
    }
  }
}

/**
 * Sign up with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} User object with uid and email
 */
export async function signUpWithEmail(email, password) {
  try {
    const user = await signupWithEmail(email, password)
    return user
  } catch (error) {
    throw {
      code: error.code || 'auth/unknown-error',
      message: error.message || 'Failed to sign up with email',
    }
  }
}

/**
 * Sign out the current user
 * @returns {Promise<void>}
 */
export async function signOut() {
  try {
    await logout()
  } catch (error) {
    throw {
      code: error.code || 'auth/unknown-error',
      message: error.message || 'Failed to sign out',
    }
  }
}

/**
 * Listen to auth state changes
 * @param {Function} callback - Called with user object or null
 * @returns {Function} Unsubscribe function
 */
export function onAuthStateChanged(callback) {
  return onAuthChange(callback)
}
