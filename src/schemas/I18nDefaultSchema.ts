import {Suspense, createElement, lazy} from 'react'
import {defineField, defineType} from 'sanity'
import {I18nFieldType, I18nFieldsConfig} from '../types/I18nFields'
import getSchemaName from '../lib/getSchemaName'
import {DEFAULT_PREFIX} from '../lib/constants'
import getSchemaTitle from '../lib/getSchemaTitle'

// loaded lazily, since it imports from the studio's lazily loaded internals entry
const I18nDefaultField = lazy(() => import('../components/I18nDefaultField'))

export const I18nDefaultSchema = (pluginConfig: I18nFieldsConfig, type: I18nFieldType): any =>
  defineType({
    name: getSchemaName(pluginConfig.prefix || DEFAULT_PREFIX, type),
    type: 'object',
    title: getSchemaTitle(pluginConfig.prefix || DEFAULT_PREFIX, type),
    fields: [...pluginConfig.locales.map((locale) => defineField({type, name: locale.code}))],
    components: {
      field: (props) =>
        createElement(
          Suspense,
          {fallback: null},
          createElement(I18nDefaultField, {fieldProps: props, pluginConfig, fieldType: type})
        ),
    },
  })
