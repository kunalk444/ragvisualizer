const txt = "The Northern Lights are one of the most beautiful natural phenomena on Earth. They appear as glowing waves of light dancing across the night sky in cold northern regions. The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland. People often travel long distances just to witness this magical display. The colors of the aurora can include green, pink, purple, and sometimes red. These colors appear when particles from the sun interact with gases in the Earth’s atmosphere. When these particles collide with oxygen and nitrogen, they release energy that becomes visible light. The movement of the lights often looks like curtains or ribbons flowing in the sky. On clear winter nights, the lights can stretch across the horizon in breathtaking patterns. Many travelers describe the experience as peaceful and unforgettable. Watching the aurora usually requires patience because the lights do not appear every night. People often wait quietly under the stars hoping the sky will suddenly glow. In remote areas with little light pollution, the display becomes even more spectacular. Photographers love capturing the aurora because every display is unique. For many people, seeing the Northern Lights is a dream that stays with them forever. The science behind the aurora begins with the Sun constantly releasing streams of charged particles known as solar wind. When these particles travel through space and reach Earth, they interact with the planet’s magnetic field. The magnetic field guides the particles toward the polar regions, which is why the aurora is usually visible near the Arctic Circle. As the particles enter the upper atmosphere, they collide with gases like oxygen and nitrogen at very high speeds. These collisions excite the gas molecules and cause them to release light as they return to their normal energy state. Different gases and altitudes create different colors in the sky. Oxygen at higher altitudes can produce rare red auroras while oxygen at lower altitudes usually creates green light. Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora.    Scientists study the aurora to better understand space weather and how solar activity affects    Earth. Strong solar storms can make the Northern Lights brighter and visible much farther from    the poles.    During powerful solar events, people in places like Scotland or the northern United States may    briefly see the aurora."

const chunkSize = 3;
const overlap = 1;
const arr = txt.split(".");
const chunks = [];
for(let i=0;i<arr.length;i+=(chunkSize-overlap)){
    const chunk = arr.slice(i,i+chunkSize).join(".").trim();
    chunks.push(chunk);
}

console.log(chunks);

export const pdfdata = {
    chunks,
    embeddings:[
        [0.03476208820939064, -0.0007014195434749126, 0.0782163217663765, 0.0027288629207760096, 0.048503339290618896, 0.01846664771437645, -0.016885843127965927, -0.0808698907494545, 0.050696369260549545, 0.038026437163352966, -0.041492290794849396, -0.02941254898905754],
        [0.07658810168504715, 0.008485301397740841, 0.021180301904678345, -0.008710729889571667, 0.09328199177980423, 0.01853031851351261, 0.0439533032476902, -0.10460959374904633, 0.07465411722660065, 0.016938453540205956, -0.006690641399472952, 0.02680554799735546],
        [0.02457098662853241, -0.007429749239236116, 0.027816183865070343, 0.02370307967066765, 0.05608012527227402, 0.01565113663673401, 0.12661130726337433, -0.11668034642934799, 0.09697778522968292, -0.0015963027253746986, -0.05766632780432701, 0.015119710937142372],
        [0.009508255869150162, -0.03451564162969589, 0.057951655238866806, 0.12768873572349548, 0.0568624772131443, -0.009253652766346931, 0.062085721641778946, -0.06244594603776932, 0.0982881486415863, 0.00889629777520895, -0.019858894869685173, 0.017143655568361282],
        [0.055690016597509384, -0.010051319375634193, 0.04025609418749809, 0.0720837339758873, 0.054778169840574265, -0.02203984558582306, 0.03151808679103851, -0.08837375789880753, 0.024528944864869118, -0.025118907913565636, -0.04990830644965172, 0.008613044396042824],
        [0.0673949345946312, -0.009739695116877556, 0.07566317170858383, 0.014949142001569271, 0.057412199676036835, -0.02233676053583622, 0.0018290710868313909, -0.06068425253033638, 0.09045065939426422, 0.004235356114804745, -0.05173744633793831, 0.021267248317599297],
        [0.05268504098057747, 0.08299292623996735, 0.10036540031433105, -0.025303363800048828, 0.08920852094888687, -0.001246076193638146, -0.04392320662736893, -0.08291710168123245, 0.05109893158078194, 0.026195159181952477, -0.07727169245481491, 0.029143277555704117],
        [0.013634164817631245, 0.020635517314076424, 0.04850716516375542, 0.05823419243097305, 0.058336175978183746, 0.030234135687351227, 0.008671599440276623, -0.11006566137075424, 0.09323973208665848, -0.0007534848991781473, -0.0321086160838604, 0.03030340187251568],
        [0.0673927590250969, -0.031116707250475883, 0.01448407769203186, 0.04933139681816101, 0.09830405563116074, -0.0035567295271903276, 0.04770289734005928, -0.05596918612718582, 0.0888218805193901, -0.014542768709361553, -0.038253072649240494, 0.028927378356456757],
        [0.028829962015151978, -0.025835739448666573, 0.07195761054754257, 0.062489092350006104, 0.0466688834130764, -0.017113571986556053, 0.05837809666991234, -0.05225241184234619, 0.1411113142967224, 0.005791257601231337, -0.05767963454127312, -0.01760680042207241],
        [-0.05097368359565735, -0.05361579358577728, 0.015994766727089882, 0.0013731064973399043, 0.0642600730061531, -0.012663047760725021, 0.07777557522058487, -0.08763275295495987, 0.09275246411561966, -0.022190414369106293, -0.03200148418545723, -0.006055549252778292],
        [-0.056015077978372574, -0.013098298572003841, 0.09794238954782486, 0.006874583661556244, 0.07774048298597336, 0.04205867275595665, 0.08596736192703247, -0.12357968837022781, 0.060158729553222656, 0.0292146485298872, -0.08550501614809036, 0.04112885892391205],
        [0.020251760259270668, 0.021328914910554886, 0.0785629078745842, 0.010792722925543785, 0.09234216064214706, -0.015284434892237186, -0.007517934311181307, -0.09482694417238235, 0.07074539363384247, 0.033952657133340836, -0.06735899299383163, 0.06323900073766708]
    ]
}

export const questions = {
  1: {
    text: "Where can the Northern Lights usually be seen?",
    embeddings:["7.02300146e-02","2.08743643e-02","3.36522982e-02","3.07204444e-02","4.41450030e-02","2.09243561e-04","-8.14975575e-02","-9.93861705e-02","5.54573797e-02","1.22479228e-02","-2.27827858e-02","-3.98785667e-03"],
    topChunks : [
        [0.7618899941444397,"The Northern Lights are one of the most beautiful natural phenomena on Earth. They appear as glowing waves of light dancing across the night sky in cold northern regions. The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland"],
        [0.6995408535003662,"In remote areas with little light pollution, the display becomes even more spectacular. Photographers love capturing the aurora because every display is unique. For many people, seeing the Northern Lights is a dream that stays with them forever"],
        [0.6922900080680847,"Strong solar storms can make the Northern Lights brighter and visible much farther from the poles. During powerful solar events, people in places like Scotland or the northern United States may briefly see the aurora"],
        [0.6495835185050964,"For many people, seeing the Northern Lights is a dream that stays with them forever. The science behind the aurora begins with the Sun constantly releasing streams of charged particles known as solar wind. When these particles travel through space and reach Earth, they interact with the planet’s magnetic field"],
        [0.6164756417274475,"The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland. People often travel long distances just to witness this magical display. The colors of the aurora can include green, pink, purple, and sometimes red"],
        [0.5717662572860718,"On clear winter nights, the lights can stretch across the horizon in breathtaking patterns. Many travelers describe the experience as peaceful and unforgettable. Watching the aurora usually requires patience because the lights do not appear every night"],
        [0.542431116104126,"When these particles collide with oxygen and nitrogen, they release energy that becomes visible light. The movement of the lights often looks like curtains or ribbons flowing in the sky. On clear winter nights, the lights can stretch across the horizon in breathtaking patterns"],
        [0.5411708950996399,"When these particles travel through space and reach Earth, they interact with the planet’s magnetic field. The magnetic field guides the particles toward the polar regions, which is why the aurora is usually visible near the Arctic Circle. As the particles enter the upper atmosphere, they collide with gases like oxygen and nitrogen at very high speeds"],
        [0.5288520455360413,"Watching the aurora usually requires patience because the lights do not appear every night. People often wait quietly under the stars hoping the sky will suddenly glow. In remote areas with little light pollution, the display becomes even more spectacular"],
        [0.5272642970085144,"Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora. Scientists study the aurora to better understand space weather and how solar activity affects Earth. Strong solar storms can make the Northern Lights brighter and visible much farther from the poles"]
    ]
  },
  2: {
    text: "What causes the Northern Lights to appear in the sky?",
    embeddings:["1.06448466e-02","1.89513043e-02","8.17135721e-02","4.89590801e-02","5.86041734e-02","-3.18365172e-02","-1.78428665e-02","-6.75036013e-02","1.00206085e-01","8.95584561e-03","-5.11877909e-02","-2.74231136e-02"],
    topChunks: [
        [0.6947588920593262,"For many people, seeing the Northern Lights is a dream that stays with them forever. The science behind the aurora begins with the Sun constantly releasing streams of charged particles known as solar wind. When these particles travel through space and reach Earth, they interact with the planet’s magnetic field"],
        [0.6820666193962097,"Strong solar storms can make the Northern Lights brighter and visible much farther from the poles. During powerful solar events, people in places like Scotland or the northern United States may briefly see the aurora"],
        [0.6772019863128662,"The Northern Lights are one of the most beautiful natural phenomena on Earth. They appear as glowing waves of light dancing across the night sky in cold northern regions. The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland"],
        [0.666845440864563,"When these particles collide with oxygen and nitrogen, they release energy that becomes visible light. The movement of the lights often looks like curtains or ribbons flowing in the sky. On clear winter nights, the lights can stretch across the horizon in breathtaking patterns"],
        [0.606986939907074,"Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora. Scientists study the aurora to better understand space weather and how solar activity affects Earth. Strong solar storms can make the Northern Lights brighter and visible much farther from the poles"],
        [0.6009295582771301,"When these particles travel through space and reach Earth, they interact with the planet’s magnetic field. The magnetic field guides the particles toward the polar regions, which is why the aurora is usually visible near the Arctic Circle. As the particles enter the upper atmosphere, they collide with gases like oxygen and nitrogen at very high speeds"],
        [0.5865949392318726,"In remote areas with little light pollution, the display becomes even more spectacular. Photographers love capturing the aurora because every display is unique. For many people, seeing the Northern Lights is a dream that stays with them forever"],
        [0.5793346166610718,"As the particles enter the upper atmosphere, they collide with gases like oxygen and nitrogen at very high speeds. These collisions excite the gas molecules and cause them to release light as they return to their normal energy state. Different gases and altitudes create different colors in the sky"],
        [0.5549355745315552,"On clear winter nights, the lights can stretch across the horizon in breathtaking patterns. Many travelers describe the experience as peaceful and unforgettable. Watching the aurora usually requires patience because the lights do not appear every night"],
        [0.5099494457244873,"Different gases and altitudes create different colors in the sky. Oxygen at higher altitudes can produce rare red auroras while oxygen at lower altitudes usually creates green light. Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora"]
    ]
  },
  3: {
    text: "What colors can the aurora display?",
    embeddings:["6.50689565e-03","4.26418856e-02","-3.98771092e-02","-1.01269698e-02","1.19949710e-02","3.64405364e-02","5.35609499e-02","-9.47826207e-02","2.56073792e-02","-1.48085615e-04","-5.52047417e-02","-1.67421270e-02"],
    topChunks:[
        [0.7719299793243408,"The colors of the aurora can include green, pink, purple, and sometimes red. These colors appear when particles from the sun interact with gases in the Earth’s atmosphere. When these particles collide with oxygen and nitrogen, they release energy that becomes visible light"],
        [0.6831607818603516,"The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland. People often travel long distances just to witness this magical display. The colors of the aurora can include green, pink, purple, and sometimes red"],
        [0.6617906093597412,"Different gases and altitudes create different colors in the sky. Oxygen at higher altitudes can produce rare red auroras while oxygen at lower altitudes usually creates green light. Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora"],
        [0.6142900586128235,"Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora. Scientists study the aurora to better understand space weather and how solar activity affects Earth"],
        [0.5961804389953613,"In remote areas with little light pollution, the display becomes even more spectacular. Photographers love capturing the aurora because every display is unique"],
        [0.5855082273483276,"Watching the aurora usually requires patience because the lights do not appear every night. People often wait quietly under the stars hoping the sky will suddenly glow"],
        [0.548805296421051,"On clear winter nights, the lights can stretch across the horizon in breathtaking patterns. Many travelers describe the experience as peaceful and unforgettable"],
        [0.5138918161392212,"Strong solar storms can make the Northern Lights brighter and visible much farther from the poles"],
        [0.49449965357780457,"The magnetic field guides solar particles toward the polar regions which is why the aurora appears near the Arctic Circle"],
        [0.4850265085697174,"The science behind the aurora begins with the Sun constantly releasing streams of charged particles known as solar wind"]
    ]
},
  4: {
    text: "Why do photographers enjoy capturing the Northern Lights?",
    embeddings:["3.24138403e-02","1.03005841e-01","9.46484283e-02","1.34552103e-02","1.23568252e-01","-8.39910563e-03","-6.18764106e-03","-6.37590140e-02","7.11855665e-02","4.08589020e-02","-7.54247308e-02","-1.67484675e-02"],
    topChunks:[
        [0.7392194271087646,"In remote areas with little light pollution, the display becomes even more spectacular. Photographers love capturing the aurora because every display is unique. For many people, seeing the Northern Lights is a dream that stays with them forever"],
        [0.6217329502105713,"The Northern Lights are one of the most beautiful natural phenomena on Earth. They appear as glowing waves of light dancing across the night sky in cold northern regions"],
        [0.6117041110992432,"Strong solar storms can make the Northern Lights brighter and visible much farther from the poles"],
        [0.5707138776779175,"On clear winter nights, the lights can stretch across the horizon in breathtaking patterns"],
        [0.5475730895996094,"For many people, seeing the Northern Lights is a dream that stays with them forever"],
        [0.5327686071395874,"Watching the aurora usually requires patience because the lights do not appear every night"],
        [0.48631396889686584,"Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora"],
        [0.44068729877471924,"The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland"],
        [0.4167822599411011,"When particles collide with oxygen and nitrogen they release energy that becomes visible light"],
        [0.3875979781150818,"Solar particles interact with Earth’s magnetic field and move toward the polar regions"]

    ]
},
  5: {
    text: "Why do people sometimes need patience when trying to see the aurora?",
    embeddings:["8.34046826e-02","-5.91066340e-03","5.10135703e-02","4.60448638e-02","5.28189652e-02","-4.85319495e-02","2.78610419e-02","-4.57556136e-02","7.03690276e-02","-9.84530989e-03","-2.58833785e-02","-2.62084045e-02"],
    topChunks:[
        [0.8175957202911377,"Watching the aurora usually requires patience because the lights do not appear every night. People often wait quietly under the stars hoping the sky will suddenly glow"],
        [0.7052664756774902,"On clear winter nights, the lights can stretch across the horizon in breathtaking patterns"],
        [0.6089390516281128,"In remote areas with little light pollution, the display becomes even more spectacular"],
        [0.5603548884391785,"Strong solar storms can make the Northern Lights brighter and visible much farther from the poles"],
        [0.5244503021240234,"For many people, seeing the Northern Lights is a dream that stays with them forever"],
        [0.4874321222305298,"The magnetic field guides solar particles toward the polar regions"],
        [0.48075559735298157,"The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland"],
        [0.4710637032985687,"The colors of the aurora can include green, pink, purple, and sometimes red"],
        [0.46814244985580444,"Scientists study the aurora to better understand space weather"],
        [0.39355263113975525,"Different gases and altitudes create different colors in the sky"]
    ]
  },
  6: {
    text: "Why do scientists study the Northern Lights?",
    embeddings:["3.81797226e-03","7.31659457e-02","7.00990781e-02","9.47003737e-02","4.12900522e-02","-3.22480612e-02","-6.73812181e-02","-3.14018838e-02","7.40385577e-02","6.59535378e-02","-4.56497036e-02","-2.74004526e-02"],
    topChunks:[
        [0.6500959992408752,"Scientists study the aurora to better understand space weather and how solar activity affects Earth"],
        [0.5872575640678406,"In remote areas with little light pollution, the display becomes even more spectacular"],
        [0.5859827399253845,"Strong solar storms can make the Northern Lights brighter and visible much farther from the poles"],
        [0.5771245956420898,"The Northern Lights are one of the most beautiful natural phenomena on Earth"],
        [0.5475267767906189,"Nitrogen can produce shades of blue and purple that shimmer along the edges of the aurora"],
        [0.5081968307495117,"On clear winter nights, the lights can stretch across the horizon in breathtaking patterns"],
        [0.4891444742679596,"Watching the aurora usually requires patience because the lights do not appear every night"],
        [0.45815566182136536,"Solar particles interact with Earth's magnetic field and move toward the polar regions"],
        [0.44659146666526794,"When particles collide with oxygen and nitrogen they release visible light"],
        [0.39937248826026917,"The lights are most commonly seen in countries like Norway, Iceland, Canada, and Finland"]
    ]
  }
};



