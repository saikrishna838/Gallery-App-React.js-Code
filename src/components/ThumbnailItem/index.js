import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, isActive, onClickThumbnail} = props
  const {id, thumbnailUrl, thumbnailAltText} = imageDetails

  const handleClick = () => {
    onClickThumbnail(id)
  }

  const activeClass = isActive ? 'active-thumbnail' : ''

  return (
    <li className="thumbnail-item">
      <button className="thumbnail-button" onClick={handleClick}>
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={`thumbnail-image ${activeClass}`}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
