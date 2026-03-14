import { useDispatch } from "react-redux";
import { toggleLogin } from "../stores/uiSlice";
import { Link } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Giriş</h1>
        <p className="mt-2 text-sm text-slate-500">
          Demo amaçlı giriş için aşağıdaki butonu kullanabilirsiniz.
        </p>
        <form className="mt-6 grid gap-4 text-sm text-slate-600">
          <div>
            <label className="text-xs text-slate-500" htmlFor="email-login">
              E-posta
            </label>
            <input
              id="email-login"
              type="email"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
              placeholder="ornek@baxar.az"
            />
          </div>
          <div>
            <label className="text-xs text-slate-500" htmlFor="password-login">
              Şifre
            </label>
            <input
              id="password-login"
              type="password"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
              placeholder="••••••••"
            />
          </div>
          <button
            type="button"
            onClick={() => dispatch(toggleLogin())}
            className="rounded-full bg-brand-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
          >
            Demo Giriş Yap
          </button>
          <Link to="/" className="text-center text-xs text-slate-500 hover:text-brand-700">
            Ana sayfaya dön
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
