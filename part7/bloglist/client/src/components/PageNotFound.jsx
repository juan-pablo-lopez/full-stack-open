const PageNotFound = ({ details }) => {
  return (
    <>
      <h2>404 &mdash; Page not found</h2>
      {details && (<p>{details}</p>)}
      <img style={{ padding: '0px 10px' }} src="/404.jpg" />
    </>
  )
}

export default PageNotFound