precision lowp float;
varying highp vec2 uv0;
uniform sampler2D u_inputTex;
uniform sampler2D u_resultTex;
uniform sampler2D u_adjustTex;
uniform sampler2D u_previewMask;
uniform int u_blendWithMask;
uniform vec4 u_maskPreviewColor;
uniform float u_maskBlendMode;
void main()
{
    if (u_blendWithMask == 0) {
        gl_FragColor = texture2D(u_resultTex, uv0);
    }
    else if (u_maskBlendMode < 0.001){
        vec4 inputColor = texture2D(u_inputTex, uv0);
        vec4 resultColor = texture2D(u_resultTex, uv0);
        vec4 adjustColor = texture2D(u_adjustTex, uv0);
        vec4 fColor = vec4(mix(adjustColor.rgb,u_maskPreviewColor.rgb,u_maskPreviewColor.a), adjustColor.a);
        resultColor.rgb = mix(fColor.rgb, inputColor.rgb, resultColor.a);
        resultColor.a = inputColor.a;
        gl_FragColor = resultColor;
    }
    else
    {
        // vec4 resultColor = texture2D(u_resultTex, uv0);
        // gl_FragColor = resultColor;
        vec4 inputColor = texture2D(u_inputTex, uv0);
        vec4 resultColor = texture2D(u_resultTex, uv0);
        vec4 adjustColor = texture2D(u_adjustTex, uv0);
        vec4 previewMask = texture2D(u_previewMask, uv0);
        vec4 selectColor = vec4(mix(adjustColor.rgb, inputColor.rgb, previewMask.a), adjustColor.a);
        vec4 selectPreviewColor = vec4(mix(vec3(0.0, 0.0, 0.0), u_maskPreviewColor.rgb, previewMask.a), u_maskPreviewColor.a);
        vec4 fColor = vec4(mix(selectColor.rgb,selectPreviewColor.rgb,selectPreviewColor.a * previewMask.a), selectColor.a);
        resultColor.rgb = mix(fColor.rgb, inputColor.rgb, resultColor.a);
        // gl_FragColor = resultColor;
        resultColor.a = inputColor.a;
        gl_FragColor = resultColor;
    }
}
