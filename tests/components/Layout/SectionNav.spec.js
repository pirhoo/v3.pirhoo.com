import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SectionNav from '@/components/Layout/SectionNav.vue'
import Logo from '@/components/Layout/Logo.vue'
import { sectionColors } from '@/composables/useSection'
import { SectionId } from '@/enums'

describe('SectionNav', () => {
  it('gives the logo the active section colour', () => {
    const wrapper = mount(SectionNav)
    const logo = wrapper.findComponent(Logo)
    expect(logo.props('color')).toBe(sectionColors[SectionId.INTRODUCTION])
  })
})
