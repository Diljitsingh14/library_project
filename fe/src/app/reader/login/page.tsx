import Header from '@/components/Header';
import './login.css';

export default function LoginPage() {
  return (
    <div>
      <Header />
      <section>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              {/* Messages would be handled here */}
            </div>
          </div>
          <div className="regs">
            <h1 className="text-white" style={{ textAlign: 'center' }}>Login</h1>
            <form action="/reader/login/" method="post" className="regsform">
              {/* {% csrf_token %} */}
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" className="form-control" required id="username" placeholder="Username" />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" name="password" className="form-control" required id="password" placeholder="Password" />
              </div>
              <div className="text-center">
                <button type="submit" className="btn btn-primary  my-3"> Login </button><br />
                <a href="/reader/register/" className="text-white">not have an account?</a><br />
                <a href="/reader/forgetpassword/" className="text-white">forgot password?</a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
