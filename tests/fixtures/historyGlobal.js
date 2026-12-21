// Copyright (C) 2026 Maxim [maxirmx] Samsonov (www.sw.consulting)
// All rights reserved.
// This file is a part of the Sarafan application

import { RouterLinkStub } from '@vue/test-utils'
import { createSarafanVuetify } from '../../src/plugins/vuetify.js'

export function historyGlobal() {
  return { plugins:[createSarafanVuetify()], stubs:{ RouterLink:RouterLinkStub } }
}
