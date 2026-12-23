
function Status(props) {
  if (props.loading) {
    return <p className="status">Loading books…</p>;
  }

  if (props.error) {
    return (
      <p className="status status-error">
        {props.error} Check your internet connection and refresh the page.
      </p>
    );
  }


  return null;
}

export default Status;
