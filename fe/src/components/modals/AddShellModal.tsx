export default function AddShellModal() {
  return (
    <div className="modal fade" id="addshell" tabIndex={-1} role="dialog" aria-labelledby="addshell" aria-hidden="true">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title" id="shellname">Shell name</h4>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <form action="/library/addshell/" className="form-group" method="POST">
              {/* {% csrf_token %} */}
              <input type="text" className="form-control my-4" name="shell_name" placeholder="Ender Shell Name" />
              <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
              <button type="submit" className="btn btn-primary">Save changes</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
