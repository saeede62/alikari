import { useEffect, useMemo, useRef, useState } from 'react'
import Modal from './Modal.jsx'
import { useI18n } from '../i18n/index.jsx'
import { SearchIcon } from './icons.jsx'

export default function SearchOverlay({ open, onClose }) {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const id = window.setTimeout(() => inputRef.current?.focus(), 60)
    return () => window.clearTimeout(id)
  }, [open])

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const match = (list) =>
      needle ? list.filter((entry) => entry.label.toLowerCase().includes(needle)) : list

    const products = t.products.items.map((item, i) => ({
      label: item.name,
      href: `#product-${i}`,
    }))
    const services = t.services.items.map((service, i) => ({
      label: service.title,
      href: `#service-${i}`,
    }))
    const pages = [
      { label: t.trade.export.label, href: '#trade-export' },
      { label: t.trade.import.label, href: '#trade-import' },
      { label: t.nav.about, href: '#about' },
      { label: t.nav.markets, href: '#markets' },
      { label: t.nav.contact, href: '#contact' },
    ]

    return [
      { title: t.search.products, items: match(products) },
      { title: t.search.services, items: match(services) },
      { title: t.search.pages, items: match(pages) },
    ].filter((group) => group.items.length > 0)
  }, [query, t])

  return (
    <Modal
      open={open}
      onClose={onClose}
      label={t.search.title}
      closeLabel={t.misc.close}
      className="modal__panel--search"
    >
      <div className="search">
        <label className="search__field">
          <SearchIcon size={20} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            placeholder={t.search.placeholder}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={t.search.placeholder}
          />
        </label>

        {groups.length === 0 ? (
          <div className="search__empty">
            <p>{t.search.empty}</p>
            <p className="search__hint">{t.search.hint}</p>
          </div>
        ) : (
          <div className="search__results">
            {groups.map((group) => (
              <div className="search__group" key={group.title}>
                <p className="search__group-title">{group.title}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={`${group.title}-${item.href}-${item.label}`}>
                      <a href={item.href} onClick={onClose}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  )
}
