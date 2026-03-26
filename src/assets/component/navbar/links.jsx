const Links = ({navLink}) => {
    return (
        <>
        <li className="hover:bg-red-400 p-2 duration-1000"><a href={navLink.path}>{navLink.name}</a></li>
        </>
    )
}
export default Links