export default function AddBookInfoModal() {
  return (
    <div className="modal fade" id="addbookinfo" tabIndex={-1} role="dialog" aria-labelledby="addbookinfo" aria-hidden="true">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title" id="bookinfo">Insert Book details</h4>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <form action="/library/addbook/" className="form-group" method="POST" encType="multipart/form-data">
              {/* {% csrf_token %} */}
              <div className="form-group">
                <label htmlFor="b_name">Book Title</label>
                <input type="text" className="form-control" name="b_name" id="b_name" maxLength={150} placeholder="Title" required />
              </div>
              Shellname :<input type="text" className="form-control" name="shellName" id="shellName" required readOnly defaultValue="" placeholder="" />
              Auther:<input type="text" className="form-control" name="auther" id="auther" required placeholder="auther" />
              {/* Thumbnail:<input type="file" name="thumbnail" id="mythumbnail" accept="image/*" className="file-input my-4" required /><br /> */}
              Pdf :<input type="file" name="myfile" id="myfile" accept="pdf/*" className="file-input my-4" required /><br />
              <button type="submit" className="btn btn-primary"><i className="fa fa-plus-square"></i> Insert book</button>
            </form>
            <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
