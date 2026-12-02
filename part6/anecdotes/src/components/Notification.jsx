import { useNotifications } from "../store"

const Notification = () => {
  const notification = useNotifications()

  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
  }

  return (
    <>
      { notification && notification.trim() !== "" && (
        <div data-testid="notification" style={style}>{ notification }</div>
      )}
    </>
  )
}

export default Notification
