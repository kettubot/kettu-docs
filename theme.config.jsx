import { useTheme } from 'next-themes'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useConfig } from 'nextra-theme-docs'

function Head() {
  const { title: pageTitle, frontMatter } = useConfig()
  const { pathname } = useRouter()
  const { resolvedTheme } = useTheme()

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const title = pathname === '/' ? 'Kettu Docs' : `${frontMatter.title ?? pageTitle} | Kettu Docs`
  const description = frontMatter.description ?? "Kettu's documentation covers everything you need to know to use Kettu, including details about every command and guides for Kettu's features."
  const image = 'https://kettu.cc/img/kettu/kettu-512.png'

  return (
    <>
      <title>{title}</title>
      <meta name='description' content={description} />

      {mounted && <meta key='theme-color' name='theme-color' content={resolvedTheme === 'light' ? '#ffffff' : '#000000'} />}
      {!mounted && <meta key='theme-color-light' name='theme-color' content='#ffffff' media='(prefers-color-scheme: light)' />}
      {!mounted && <meta key='theme-color-dark' name='theme-color' content='#000000' media='(prefers-color-scheme: dark)' />}

      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={image} />
      <meta property='og:image:alt' content="Kettu's logo" />
      <meta property='og:type' content='website' />
      <meta property='og:site_name' content='Kettu' />
      <meta property='og:locale' content='en_US' />
      <meta name='twitter:card' content='summary' />
      <meta name='twitter:title' content={title} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={image} />
      {pathname !== '/404' && <meta property='og:url' content={`https://kettu.cc/docs${pathname}`} />}
      {pathname !== '/404' && <link rel='canonical' href={`https://kettu.cc/docs${pathname}`} />}
      {pathname === '/404' && <meta name='robots' content='noindex' />}

      <link rel='icon' type='image/png' sizes='32x32' href='/favicon/favicon-32x32.png' />
      <link rel='icon' type='image/png' sizes='16x16' href='/favicon/favicon-16x16.png' />
      <link rel='apple-touch-icon' sizes='180x180' href='/favicon/apple-touch-icon.png' />
      <link rel='manifest' href='/site.webmanifest' />
    </>
  )
}

function Logo() {
  return (
    <span className='kettu-logo'>
      <a href='/' className='kettu-logo-site'>
        Kettu
      </a>

      <NextLink href='/' className='kettu-logo-docs'>
        Docs
      </NextLink>
    </span>
  )
}

function Footer() {
  return (
    <div className='kettu-footer'>
      <span suppressHydrationWarning>{`© ${new Date().getFullYear()} Kettu`}</span>
      <nav aria-label='Footer'>
        <a href='/'>Home</a>
         <a href='https://discordapp.com/invite/4Bavumy' target='_blank' rel='noreferrer'>
          Support
        </a>
        <NextLink href='/privacy-policy'>Privacy</NextLink>
        <NextLink href='/terms-of-service'>Terms</NextLink>
      </nav>
    </div>
  )
}

export default {
  logo: Logo,
  logoLink: false,
  head: Head,

  // theme based on main site
  color: { hue: 34, saturation: 100, lightness: { dark: 50, light: 42 } },
  backgroundColor: { dark: '0,0,0', light: '255,255,255' },

  // this makes sure the theme doesn't collide and cause weird issues
  // (also default to dark like the main site)
  nextThemes: { storageKey: 'docs-theme', defaultTheme: 'dark' },

  chat: { link: 'https://discordapp.com/invite/4Bavumy' },
  footer: { content: Footer },
  feedback: { content: null },
  editLink: { component: null },
  notFound: { content: null }
}
