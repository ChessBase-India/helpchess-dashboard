'use client'

import { useState } from 'react'
import { toast } from 'sonner'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useRolesQuery } from '@/hooks/use-roles'
import { useCreateUserMutation, useUpdateUserMutation } from '@/hooks/use-users'
import { type User, type UserStatus } from '@/types'

interface UserFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: User | null
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function UserFormModal({ open, onOpenChange, user }: UserFormModalProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        if (!val) {
          onOpenChange(false)
        } else {
          onOpenChange(val)
        }
      }}
    >
      <DialogContent className="sm:max-w-lg rounded-2xl">
        <DialogHeader>
          <DialogTitle>{user ? 'Edit User' : 'Add New User'}</DialogTitle>
          {!user && (
            <DialogDescription>Create a new portal user account.</DialogDescription>
          )}
        </DialogHeader>
        {open && (
          <UserForm
            key={user?._id ?? 'new'}
            user={user}
            onDone={() => {
              onOpenChange(false)
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

interface UserFormProps {
  user: User | null
  onDone: () => void
}

function UserForm({ user, onDone }: UserFormProps) {
  const createUser = useCreateUserMutation()
  const updateUser = useUpdateUserMutation()
  const rolesQuery = useRolesQuery({ status: 'all', pageSize: 100 })

  const isEditing = Boolean(user)

  const [firstName, setFirstName] = useState(user?.firstName ?? '')
  const [lastName, setLastName] = useState(user?.lastName ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [password, setPassword] = useState('')
  const [roleId, setRoleId] = useState(user?.roleId?._id ?? '')
  const [status, setStatus] = useState<UserStatus>(user?.status ?? 'active')

  const isSubmitting = createUser.isPending || updateUser.isPending

  const roles = rolesQuery.data?.items ?? []

  const handleSubmit = () => {
    if (!firstName.trim() || !lastName.trim()) {
      toast.error('Please enter first and last name')
      return
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      toast.error('Please enter a valid email address')
      return
    }
    if (!isEditing && password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }
    if (!roleId) {
      toast.error('Please select a role')
      return
    }

    if (isEditing && user) {
      const payload: Record<string, string> = {}
      if (firstName.trim() !== user.firstName) {
        payload.firstName = firstName.trim()
      }
      if (lastName.trim() !== user.lastName) {
        payload.lastName = lastName.trim()
      }
      if (email.trim() !== user.email) {
        payload.email = email.trim().toLowerCase()
      }
      if (password) {
        payload.password = password
      }
      if (roleId !== user.roleId?._id) {
        payload.roleId = roleId
      }
      if (status !== user.status) {
        payload.status = status
      }

      if (Object.keys(payload).length === 0) {
        toast.info('No changes to save')
        return
      }

      updateUser.mutate(
        { userId: user._id, payload },
        { onSuccess: onDone }
      )
    } else {
      createUser.mutate(
        {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          password,
          roleId,
          status,
        },
        { onSuccess: onDone }
      )
    }
  }

  return (
    <>
      <div className="grid gap-4 py-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>First Name</Label>
            <Input
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value)
              }}
              className="rounded-xl"
              placeholder="e.g. Rahul"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Last Name</Label>
            <Input
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value)
              }}
              className="rounded-xl"
              placeholder="e.g. Verma"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            className="rounded-xl"
            placeholder="rahul@example.com"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>{isEditing ? 'New Password (Optional)' : 'Password'}</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
              }}
              className="rounded-xl"
              placeholder={isEditing ? 'Leave blank to keep current' : 'Min. 8 characters'}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select
              value={status}
              onValueChange={(val) => {
                setStatus(val as UserStatus)
              }}
            >
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Role</Label>
          <Select value={roleId || undefined} onValueChange={setRoleId}>
            <SelectTrigger className="rounded-xl">
              <SelectValue
                placeholder={
                  rolesQuery.isLoading
                    ? 'Loading roles…'
                    : rolesQuery.isError
                      ? 'Error loading roles'
                      : 'Select role'
                }
              />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {roles.length === 0 ? (
                <div className="px-3 py-2 text-sm text-muted-foreground">
                  {rolesQuery.isLoading ? 'Fetching roles…' : 'No roles available'}
                </div>
              ) : (
                roles.map((role) => {
                  return (
                    <SelectItem key={role._id} value={role._id}>
                      <span className="font-medium">{role.name}</span>
                      {role.description ? (
                        <span className="ml-1.5 text-xs text-muted-foreground">
                          ({role.description})
                        </span>
                      ) : null}
                    </SelectItem>
                  )
                })
              )}
            </SelectContent>
          </Select>
        </div>
      </div>
      <DialogFooter className="gap-2 sm:gap-0">
        <Button variant="outline" onClick={onDone} className="rounded-full px-5 text-xs">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="rounded-full px-5 text-xs bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all"
        >
          {isSubmitting ? 'Saving…' : isEditing ? 'Save Changes' : 'Create User'}
        </Button>
      </DialogFooter>
    </>
  )
}
