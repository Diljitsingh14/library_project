export default function BookViewModal() {
  return (
    <div className="modal fade" id="bookview" tabIndex={-1} role="dialog" aria-labelledby="bookview" aria-hidden="true">
      <div className="modal-dialog mx-auto bookDis" role="document">
        <div className="modal-content" >
          <div className="modal-header">
            <h4 className="modal-title" id="bookname"><i className="fa fa-barcode"></i></h4>
            <div className="display-inline operation-bar">
              <h2 className="float-right"><i className="fa fa-floppy-o mx-2" data-toggle="tooltip" data-placement="top" title="Save" ></i></h2>
            </div>
            <button type="button" className="close" data-dismiss="modal" data-toggle="tooltip" data-placement="top" title="Close" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body p-0">
            <canvas id="pdfview" style={{ width: '100%' }}></canvas>
          </div>
          <div className="model-footer">
            <div className="w3-center my-1">
              <button type="button" className="btn btn-danger mr-auto w3-left" data-dismiss="modal"><i className="fa fa-window-close-o"></i> Close</button>
              <button className="btn btn-primary mx-auto" ><i className="fa fa-caret-square-o-left"></i> Prev</button>
              <span className="badge badge-lg badge-primary" id="pageno"><input type="number" className="form-control" name="pagenoInp" id="pagenoInp" maxLength={-1} style={{ width: '50px', WebkitAppearance: 'none', MozAppearance: 'none' }} /></span>/
              <span className="badge badge-lg badge-primary" id="endpage"></span>
              <button className="btn btn-success mx-auto" ><i className="fa fa-paper-plane"></i> Go</button>
              <button className="btn btn-primary mx-auto" ><i className="fa fa-caret-square-o-right"></i> Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
