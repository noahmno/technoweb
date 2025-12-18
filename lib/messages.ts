'use server'

import pool from './db'

export async function createMessage(formData: FormData) {
  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const content = formData.get('content') as string

  await pool.query(
    'INSERT INTO messages (first_name, last_name, content) VALUES ($1, $2, $3)',
    [firstName, lastName, content]
  )
}