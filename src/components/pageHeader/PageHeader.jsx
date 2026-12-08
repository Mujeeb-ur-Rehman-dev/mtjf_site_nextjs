'use client';

import { assetSrc } from '@/lib/assetSrc';
import Link from 'next/link';
import './PageHeader.css'

const PageHeader = ({ title, image, imageMob, url, onClick }) => {
  const desktopImg = (
    <img
      src={assetSrc(image)}
      alt={title}
      className="page-header-image page-header-image--desktop"
    />
  )
  const mobileImg = (
    <img
      src={assetSrc(imageMob || image)}
      alt={title}
      className="page-header-image page-header-image--mobile"
    />
  )

  const images = (
    <>
      {desktopImg}
      {mobileImg}
    </>
  )

  return (
    <section className="page-header">
      <div className="page-header-container">
        <div
          className="page-header-image-wrapper"
          onClick={onClick}
          style={onClick ? { cursor: 'pointer' } : undefined}
        >
          {url ? <Link href={url}>{images}</Link> : images}
        </div>
      </div>
    </section>
  )
}

export default PageHeader

