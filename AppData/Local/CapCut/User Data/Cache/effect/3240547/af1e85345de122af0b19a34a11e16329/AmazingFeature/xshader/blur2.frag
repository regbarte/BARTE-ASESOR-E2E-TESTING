precision mediump float;

uniform sampler2D inputTexture; 
uniform sampler2D skinmaskTexture;

varying highp vec2 textureCoordinate; 
varying highp vec4 textureShift_1; 
varying highp vec4 textureShift_2; 


void main() { 
    vec4 curColor = texture2D(inputTexture, textureCoordinate);
    float skinArea = texture2D(skinmaskTexture, textureCoordinate).a;  

    float toleranceFactor = 5.2486386;

    if (skinArea > 0.1) {
        mediump float sum_weight; 
        mediump vec3 sum;
        mediump float sum_g;
        mediump vec4 neighborColor;
        mediump float color_dist; 
        mediump float sample_weight; 
        sum_weight = 0.375; 
        sum = curColor.rgb * 0.375; 
        sum_g = curColor.g;

        neighborColor = texture2D(inputTexture, textureShift_1.xy); 
        color_dist = min(distance(curColor.rgb, neighborColor.rgb) * toleranceFactor, 1.0); 
        sample_weight = 0.25 * (1.0 - color_dist); 
        sum_weight += sample_weight; 
        sum += neighborColor.rgb * sample_weight; 
        sum_g += neighborColor.g;
        
        neighborColor = texture2D(inputTexture, textureShift_1.zw); 
        color_dist = min(distance(curColor.rgb, neighborColor.rgb) * toleranceFactor, 1.0); 
        sample_weight = 0.25 * (1.0 - color_dist); 
        sum_weight += sample_weight; 
        sum += neighborColor.rgb * sample_weight; 
        sum_g += neighborColor.g;
        
        neighborColor = texture2D(inputTexture, textureShift_2.xy); 
        color_dist = min(distance(curColor.rgb, neighborColor.rgb) * toleranceFactor, 1.0); 
        sample_weight = 0.0625 * (1.0 - color_dist); 
        sum_weight += sample_weight; 
        sum += neighborColor.rgb * sample_weight; 
        sum_g += neighborColor.g;
        
        neighborColor = texture2D(inputTexture, textureShift_2.zw); 
        color_dist = min(distance(curColor.rgb, neighborColor.rgb) * toleranceFactor, 1.0); 
        sample_weight = 0.0625 * (1.0 - color_dist); 
        sum_weight += sample_weight; 
        sum += neighborColor.rgb * sample_weight; 
        sum_g += neighborColor.g;

        // co-variance
        mediump float varColor = (curColor.g - sum_g * 0.2) * 7.07;
        varColor = min(varColor * varColor, 1.0);

        if (sum_weight < 0.4) { 
            gl_FragColor = vec4(curColor.rgb, varColor); 
        } 
        else if (sum_weight < 0.5) 
        { 
            gl_FragColor = vec4(mix(curColor.rgb, sum / sum_weight, (sum_weight - 0.4) / 0.1), varColor); 
        } 
        else 
        { 
            gl_FragColor = vec4(sum / sum_weight, varColor); 
        } 
    } 
    else 
    { 
        gl_FragColor = curColor; 
    } 
}