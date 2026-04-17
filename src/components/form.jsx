import Button from "./button";
function form(){
    return(
    <div>
        <form className="max-w-md mx-auto mt-8 p-4 border rounded">
            
<input type="text" className="border p-2 rounded w-full" /><br />
<input type="password" className="border p-2 rounded w-full mt-4" /><br />
<Button />
</form>
    </div>

    );
}
export default form;
