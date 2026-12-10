import {CurrentUser, FieldMember, ObjectMember, SanityDocument} from 'sanity'
import userCan from './userCan'
import validateConditionalProperty from './validateConditionalProperty'
import {InternalLocale} from '../types/Locale'

interface validateLocaleRestrictionsProps {
  userRoles: string[]
  locale: InternalLocale
  currentUser: CurrentUser | null
  fieldValue: {[key: string]: unknown}
  document: SanityDocument | undefined
  members: ObjectMember[]
  currentPath: string
}

const validateLocaleRestrictions = ({
  locale,
  userRoles,
  document,
  currentUser,
  fieldValue,
  members,
  currentPath,
}: validateLocaleRestrictionsProps): InternalLocale => {
  const currentMember = (members as FieldMember[]).find((member) => member.name === locale.code)
  return {
    ...locale,
    isHidden:
      !userCan(userRoles, locale.visibleFor) ||
      validateConditionalProperty(locale.hidden, document, currentUser, fieldValue, [currentPath]),
    isReadOnly:
      currentMember?.field.readOnly ||
      !userCan(userRoles, locale.editableFor) ||
      validateConditionalProperty(locale.readOnly, document, currentUser, fieldValue, [
        currentPath,
      ]),
  }
}

export default validateLocaleRestrictions
