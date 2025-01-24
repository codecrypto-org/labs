
gh repo create codecrypto-academy/js_0010_basico_test --public
gh repo create codecrypto-academy/js_0020_expresiones_test --public
gh repo create codecrypto-academy/js_0030_algo_test --public
gh repo create codecrypto-academy/js_0040_arr_obj_test --public
gh repo create codecrypto-academy/js_0045_oo_test --public
gh repo create codecrypto-academy/js_0050_async_await_test --public
gh repo create codecrypto-academy/sql_0010_basico_test --public
gh repo create codecrypto-academy/sql_0020_avanzado_test --public

gh repo delete Jviejo/js_0010_basico_test --yes
gh repo delete Jviejo/js_0020_expresiones_test --yes
gh repo delete Jviejo/js_0030_algo_test --yes
gh repo delete Jviejo/js_0040_arr_obj_test --yes
gh repo delete Jviejo/js_0045_oo_test --yes
gh repo delete Jviejo/js_0050_async_await_test --yes
gh repo delete Jviejo/sql_0010_basico_test --yes
gh repo delete Jviejo/sql_0020_avanzado_test --yes


cd js_0010_basico_test && git add . && git commit -m "first" && git push && cd ..
cd js_0020_expresiones_test && git add . && git commit -m "first" && git push && cd ..
cd js_0030_algo_test && git add . && git commit -m "first" && git push && cd ..
cd js_0040_arr_obj_test && git add . && git commit -m "first" && git push && cd ..
cd js_0045_oo_test && git add . && git commit -m "first" && git push && cd ..
cd js_0050_async_await_test && git add . && git commit -m "first" && git push && cd ..
cd sql_0010_basico_test && git add . && git commit -m "first" && git push && cd ..
cd sql_0020_avanzado_test && git add . && git commit -m "first" && git push && cd ..