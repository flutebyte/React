const ImageCard = ({ download_url, author }) => {
  return (
    <div>
      <img src={download_url} width={200} />
      <p>{author}</p>
    </div>
  )
}

export default ImageCard