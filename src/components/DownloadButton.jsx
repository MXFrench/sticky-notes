
const DownloadButton = ({ textOutput, fileName, className, children }) => {
  const file = new Blob([textOutput], {type: "text/plain"});

  return (
    <button className={className}>
      <a download={fileName} target="_blank" rel="noreferrer"
        href={URL.createObjectURL(file)}
      >{children}</a>
    </button>
  )
}

export default DownloadButton