import { createContext, useContext, useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const AuthContext = createContext(null)

const DEMO_ADMIN_KEY = 'wcct_demo_admin_session_v1'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null) // 'super_admin' | 'editor' | 'data_manager' | null
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      try {
        const saved = localStorage.getItem(DEMO_ADMIN_KEY)
        if (saved) {
          const parsed = JSON.parse(saved)
          setUser(parsed.user)
          setRole(parsed.role)
        }
      } catch {
        // ignore
      }
      setLoading(false)
      return
    }

    let active = true
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!active) return
      if (session?.user) {
        setUser(session.user)
        const { data } = await supabase
          .from('admin_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .maybeSingle()
        if (active) setRole(data?.role || null)
      }
      if (active) setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        setUser(session.user)
        const { data } = await supabase
          .from('admin_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .maybeSingle()
        setRole(data?.role || null)
      } else {
        setUser(null)
        setRole(null)
      }
    })

    return () => {
      active = false
      listener?.subscription?.unsubscribe()
    }
  }, [])

  async function signIn(email, password) {
    if (!isSupabaseConfigured) {
      throw new Error('Use Demo Role Sign-In when Supabase .env keys are not configured.')
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    const { data: roleRow } = await supabase
      .from('admin_roles')
      .select('role')
      .eq('user_id', data.user.id)
      .maybeSingle()
    if (!roleRow?.role) {
      await supabase.auth.signOut()
      throw new Error('This account does not have an assigned admin role in admin_roles.')
    }
    setUser(data.user)
    setRole(roleRow.role)
    return roleRow.role
  }

  function signInDemo(selectedRole = 'super_admin') {
    const demoUser = {
      id: 'demo-admin',
      email: `${selectedRole}@wcct-alumni.demo`,
      user_metadata: { full_name: `Demo ${selectedRole.replace('_', ' ')}` },
    }
    setUser(demoUser)
    setRole(selectedRole)
    localStorage.setItem(DEMO_ADMIN_KEY, JSON.stringify({ user: demoUser, role: selectedRole }))
  }

  async function signOut() {
    if (!isSupabaseConfigured) {
      localStorage.removeItem(DEMO_ADMIN_KEY)
      setUser(null)
      setRole(null)
      return
    }
    await supabase.auth.signOut()
    setUser(null)
    setRole(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        isSupabaseConfigured,
        signIn,
        signInDemo,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
