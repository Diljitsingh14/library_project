export default function ShellInfoModal() {
  return (
    <div className="modal fade" id="shell_info" tabIndex={-1} role="dialog" aria-labelledby="shell_info" aria-hidden="true">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title" style={{ width: '100%' }} id="bookinfo"><span className="t_shell_name"></span> <i className="fa fa-info-circle tild"></i> <span className="t_shell_owner float-right"></span></h4>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <div className="container">
              <table className="table table-light rounded table-hover">
                <tbody>
                  <tr>
                    <th>Name</th>
                    <td className="t_shell_name"></td>
                  </tr>
                  <tr>
                    <th>create by</th>
                    <td className="t_shell_owner"></td>
                  </tr>
                  <tr>
                    <td>privacy</td>
                    <td id="t_shell_privacy"></td>
                  </tr>
                  <tr>
                    <td>Contribution</td>
                    <td id="t_shell_contrib"></td>
                  </tr>
                  <tr>
                    <td>no_of_books</td>
                    <td id="t_books_inside"></td>
                  </tr>
                  <tr>
                    <td>Create On</td>
                    <td id="t_shell_date"></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
