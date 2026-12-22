import Button from './Button.jsx'

export default function NavBarButton() {
  return (
    <div className="order-3 flex w-full shrink-0 items-center justify-end gap-2 sm:ml-auto sm:w-auto">
      <Button small compact dark>Crear Cuenta</Button>
      <Button small compact>Iniciar Sesión</Button>
    </div>
  )
}
