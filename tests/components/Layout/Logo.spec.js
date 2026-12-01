import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Logo from '@/components/Layout/Logo.vue'

describe('Logo', () => {
  it('has an accessible name', () => {
    const wrapper = mount(Logo)
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('pirhoo')
  })

  it('sets the bar colour from the color prop', () => {
    const wrapper = mount(Logo, { props: { color: '#123456' } })
    expect(wrapper.attributes('style')).toContain('--logo-bar: #123456')
  })

  it('has no inline override without color', () => {
    const wrapper = mount(Logo)
    expect(wrapper.attributes('style')).toBeUndefined()
  })

  it('letter uses currentColor', () => {
    const wrapper = mount(Logo)
    const paths = wrapper.findAll('path')
    expect(paths).toHaveLength(2)
    paths.forEach(path => expect(path.attributes('fill')).toBe('currentColor'))
  })
})
