package com.mix.freecode

import android.annotation.SuppressLint
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.webkit.WebViewAssetLoader
import okhttp3.Call
import okhttp3.Headers.Companion.toHeaders
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private var filePathCallback: ValueCallback<Array<Uri>>? = null

    private val executor = Executors.newCachedThreadPool()
    private val activeCalls = ConcurrentHashMap<String, Call>()

    private val httpClient: OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(30, TimeUnit.SECONDS)
        .readTimeout(240, TimeUnit.SECONDS)
        .writeTimeout(120, TimeUnit.SECONDS)
        .followRedirects(true)
        .build()

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val callback = filePathCallback ?: return@registerForActivityResult
        val uris: Array<Uri>? = if (result.resultCode == RESULT_OK && result.data != null) {
            val clipData = result.data?.clipData
            when {
                clipData != null -> Array(clipData.itemCount) { i -> clipData.getItemAt(i).uri }
                result.data?.data != null -> arrayOf(result.data!!.data!!)
                else -> null
            }
        } else {
            null
        }
        callback.onReceiveValue(uris)
        filePathCallback = null
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        window.statusBarColor = Color.parseColor("#080B12")
        window.navigationBarColor = Color.parseColor("#080B12")

        webView = WebView(this)
        webView.setBackgroundColor(Color.parseColor("#080B12"))
        WebView.setWebContentsDebuggingEnabled(true)
        setContentView(webView)

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            allowFileAccess = true
            allowContentAccess = true
            mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
            cacheMode = WebSettings.LOAD_DEFAULT
            useWideViewPort = true
            loadWithOverviewMode = true
            textZoom = 100
            mediaPlaybackRequiresUserGesture = false
            userAgentString = "$userAgentString MixFreeCode/2.1.0"
        }

        webView.addJavascriptInterface(MixBridge(this), "MixBridge")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val url = request.url.toString()
                if (url.startsWith("https://appassets.androidplatform.net/")) {
                    return false
                }
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                    true
                } catch (_: Exception) {
                    false
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                view: WebView?,
                callback: ValueCallback<Array<Uri>>?,
                params: FileChooserParams?
            ): Boolean {
                filePathCallback?.onReceiveValue(null)
                filePathCallback = callback
                return try {
                    val acceptTypes = params?.acceptTypes?.filter { !it.isNullOrBlank() } ?: emptyList()
                    val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                        if (acceptTypes.size == 1) {
                            type = acceptTypes[0]
                        } else {
                            type = "*/*"
                            if (acceptTypes.isNotEmpty()) {
                                putExtra(Intent.EXTRA_MIME_TYPES, acceptTypes.toTypedArray())
                            }
                        }
                    }
                    fileChooserLauncher.launch(Intent.createChooser(intent, "Mix Free Code"))
                    true
                } catch (_: Exception) {
                    filePathCallback = null
                    false
                }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    "(function(){ return window.__mixHandleBack ? window.__mixHandleBack() : false; })()"
                ) { result ->
                    if (result != "true") {
                        if (webView.canGoBack()) {
                            webView.goBack()
                        } else {
                            finish()
                        }
                    }
                }
            }
        })

        webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")
    }

    private fun emitJs(script: String) {
        runOnUiThread {
            if (!isFinishing && !isDestroyed) {
                webView.evaluateJavascript(script, null)
            }
        }
    }

    private fun jsonQuote(value: String): String = JSONObject.quote(value)

    inner class MixBridge(private val context: Context) {
        private val prefs = context.getSharedPreferences("mix_free_code_prefs", Context.MODE_PRIVATE)

        @JavascriptInterface
        fun getAppVersion(): String = "2.1.0"

        @JavascriptInterface
        fun savePref(key: String, value: String) {
            prefs.edit().putString(key, value).apply()
        }

        @JavascriptInterface
        fun getPref(key: String): String {
            return prefs.getString(key, "") ?: ""
        }

        @JavascriptInterface
        fun copyText(text: String) {
            runOnUiThread {
                val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                cm.setPrimaryClip(ClipData.newPlainText("Mix Free Code", text))
            }
        }

        @JavascriptInterface
        fun toast(message: String) {
            runOnUiThread {
                Toast.makeText(context, message, Toast.LENGTH_SHORT).show()
            }
        }

        @JavascriptInterface
        fun shareText(title: String, text: String) {
            runOnUiThread {
                val intent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_SUBJECT, title)
                    putExtra(Intent.EXTRA_TEXT, text)
                }
                context.startActivity(Intent.createChooser(intent, title))
            }
        }

        @JavascriptInterface
        fun openExternal(url: String) {
            runOnUiThread {
                try {
                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                    context.startActivity(intent)
                } catch (_: Exception) {
                    Toast.makeText(context, "Cannot open URL", Toast.LENGTH_SHORT).show()
                }
            }
        }

        @JavascriptInterface
        fun cancelStream(reqId: String) {
            activeCalls.remove(reqId)?.cancel()
        }

        @JavascriptInterface
        fun httpRequest(
            reqId: String,
            method: String,
            url: String,
            headersJson: String,
            body: String
        ) {
            executor.execute {
                val startMs = System.currentTimeMillis()
                try {
                    val headerMap = mutableMapOf<String, String>()
                    if (headersJson.isNotBlank()) {
                        val obj = JSONObject(headersJson)
                        val keys = obj.keys()
                        while (keys.hasNext()) {
                            val k = keys.next()
                            headerMap[k] = obj.optString(k, "")
                        }
                    }

                    val upper = method.uppercase()
                    val reqBuilder = Request.Builder()
                        .url(url)
                        .headers(headerMap.toHeaders())

                    if (upper == "POST" || upper == "PUT" || upper == "PATCH") {
                        val contentType = headerMap.entries
                            .firstOrNull { it.key.equals("content-type", ignoreCase = true) }
                            ?.value ?: "application/json; charset=utf-8"
                        reqBuilder.method(upper, body.toRequestBody(contentType.toMediaType()))
                    } else {
                        reqBuilder.method(upper, null)
                    }

                    val call = httpClient.newCall(reqBuilder.build())
                    activeCalls[reqId] = call
                    val response = call.execute()
                    val respBody = response.body?.string() ?: ""
                    val elapsed = System.currentTimeMillis() - startMs
                    val code = response.code
                    response.close()
                    activeCalls.remove(reqId)

                    val payload = JSONObject().apply {
                        put("ok", code in 200..299)
                        put("status", code)
                        put("latencyMs", elapsed)
                        put("body", respBody)
                    }.toString()

                    emitJs("window.__mixHttpResult(${jsonQuote(reqId)}, $payload);")
                } catch (e: Exception) {
                    activeCalls.remove(reqId)
                    val elapsed = System.currentTimeMillis() - startMs
                    val payload = JSONObject().apply {
                        put("ok", false)
                        put("status", 0)
                        put("latencyMs", elapsed)
                        put("error", e.message ?: "Network error")
                        put("body", "")
                    }.toString()
                    emitJs("window.__mixHttpResult(${jsonQuote(reqId)}, $payload);")
                }
            }
        }

        @JavascriptInterface
        fun streamRequest(
            reqId: String,
            url: String,
            headersJson: String,
            body: String
        ) {
            executor.execute {
                var call: Call? = null
                try {
                    val headerMap = mutableMapOf<String, String>()
                    if (headersJson.isNotBlank()) {
                        val obj = JSONObject(headersJson)
                        val keys = obj.keys()
                        while (keys.hasNext()) {
                            val k = keys.next()
                            headerMap[k] = obj.optString(k, "")
                        }
                    }

                    val contentType = headerMap.entries
                        .firstOrNull { it.key.equals("content-type", ignoreCase = true) }
                        ?.value ?: "application/json; charset=utf-8"

                    val req = Request.Builder()
                        .url(url)
                        .headers(headerMap.toHeaders())
                        .post(body.toRequestBody(contentType.toMediaType()))
                        .build()

                    call = httpClient.newCall(req)
                    activeCalls[reqId] = call

                    val response = call.execute()
                    val code = response.code
                    if (code !in 200..299) {
                        val errText = response.body?.string() ?: "HTTP $code"
                        response.close()
                        activeCalls.remove(reqId)
                        emitJs("window.__mixStreamError(${jsonQuote(reqId)}, $code, ${jsonQuote(errText)});")
                        return@execute
                    }

                    val bodyStream = response.body?.byteStream()
                    if (bodyStream != null) {
                        val reader = BufferedReader(InputStreamReader(bodyStream, Charsets.UTF_8))
                        var line: String?
                        while (reader.readLine().also { line = it } != null) {
                            val current = line ?: continue
                            if (current.isNotEmpty()) {
                                emitJs("window.__mixStreamLine(${jsonQuote(reqId)}, ${jsonQuote(current)});")
                            }
                        }
                        reader.close()
                    }
                    response.close()
                    activeCalls.remove(reqId)
                    emitJs("window.__mixStreamDone(${jsonQuote(reqId)}, $code);")
                } catch (e: Exception) {
                    val cancelled = call?.isCanceled() == true
                    activeCalls.remove(reqId)
                    if (cancelled) {
                        emitJs("window.__mixStreamDone(${jsonQuote(reqId)}, -1);")
                    } else {
                        emitJs("window.__mixStreamError(${jsonQuote(reqId)}, 0, ${jsonQuote(e.message ?: "Stream error")});")
                    }
                }
            }
        }
    }

    override fun onDestroy() {
        activeCalls.values.forEach { it.cancel() }
        activeCalls.clear()
        executor.shutdownNow()
        webView.destroy()
        super.onDestroy()
    }
}
