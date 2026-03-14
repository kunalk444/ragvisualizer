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
}

