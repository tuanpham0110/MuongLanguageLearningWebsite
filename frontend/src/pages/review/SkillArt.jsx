/** Small illustrations for the skill cards. */
const PICTURES = {
    listen: (
        <>
            <path d="M22 62V50a38 38 0 0 1 76 0v12" stroke="#21639c" strokeWidth="9" fill="none" />
            <rect x="11" y="47" rx="11" width="22" height="36" fill="#174c7c" />
            <rect x="87" y="47" rx="11" width="22" height="36" fill="#174c7c" />
            <rect x="23" y="45" width="12" height="40" rx="6" fill="#418bd1" />
            <rect x="85" y="45" width="12" height="40" rx="6" fill="#418bd1" />
            <path d="M44 61v9m8-17v25m8-34v42m8-31v20m8-14v8" stroke="#ef8124" strokeWidth="5" strokeLinecap="round" />
        </>
    ),
    speak: (
        <>
            <path d="M67 13h32q15 0 15 15v12q0 14-13 14v10L87 54H67q-15 0-15-14V28q0-15 15-15" fill="#ffad53" />
            <path d="M68 34h1m12 0h1m12 0h1" stroke="white" strokeWidth="6" strokeLinecap="round" />
            <rect x="26" y="22" width="32" height="49" rx="16" fill="#e36121" />
            <path d="M16 51a26 26 0 0 0 52 0M42 78v15m-14 0h28" stroke="#743d28" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M27 39h9m-9 10h9m-9 10h9" stroke="#ffd6a8" strokeWidth="3" />
        </>
    ),
    read: (
        <>
            <path fill="#146443" d="M6 29h108v62H6z" />
            <path fill="#fff" d="M11 17q30-5 49 9 20-14 49-9v64q-25-4-49 6-20-10-49-6Z" />
            <path d="M60 27v60" stroke="#bddfb6" strokeWidth="3" />
            <path d="M21 39h26M21 50h21M21 61h28m22-9h25M71 63h18" stroke="#87bf65" strokeWidth="5" strokeLinecap="round" />
            <path d="M82 17v27l8-6 7 6V16z" fill="#f38a35" />
        </>
    ),
    write: (
        <>
            <g transform="rotate(-8 60 50)">
                <rect x="21" y="12" width="66" height="85" rx="8" fill="#d88f32" />
                <rect x="25" y="10" width="66" height="83" rx="7" fill="white" />
                <path d="M39 33h36M39 46h34M39 59h22M39 72h19" stroke="#a3cab8" strokeWidth="4" strokeLinecap="round" />
            </g>
            <g transform="rotate(32 86 52)">
                <rect x="77" y="11" width="18" height="69" rx="4" fill="#ff9b21" />
                <path d="M77 25h18v6H77" fill="#13714c" />
                <path d="M77 80h18l-9 16z" fill="#eab972" />
                <path d="M82 89h8l-4 7z" fill="#264e39" />
            </g>
        </>
    ),
    vocab: (
        <>
            <g transform="rotate(12 65 50)">
                <rect x="40" y="13" rx="9" width="61" height="78" fill="#119377" />
                <path d="M55 63h32M56 73h22" stroke="#87e0b9" strokeWidth="4" strokeLinecap="round" />
            </g>
            <g transform="rotate(-12 46 58)">
                <rect x="17" y="22" rx="9" width="60" height="75" fill="#82c9af" />
                <rect x="17" y="17" rx="9" width="60" height="75" fill="#fff" />
                <text x="47" y="65" textAnchor="middle" fontFamily="Arial" fontSize="41" fontWeight="700" fill="#107153">
                    Ă
                </text>
                <path d="M32 76h30" stroke="#f3ad3e" strokeWidth="5" strokeLinecap="round" />
            </g>
        </>
    ),
    grammar: (
        <>
            <path d="M16 40h16a11 11 0 1 1 13 0h14v16a10 10 0 1 1 0 14v17H16V71a11 11 0 1 0 0-15Z" fill="#8966bd" />
            <path d="M66 38h15a11 11 0 1 1 13 0h14v47H66V73a14 14 0 1 0 0-22Z" fill="#f0a346" />
            <path d="m28 61 7 7 12-14" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
    ),
};

export default function SkillArt({ skill, className = 'skill-art' }) {
    return (
        <svg className={className} viewBox="0 0 120 110" aria-hidden="true">
            <ellipse cx="60" cy="99" rx="44" ry="5" fill="#233626" opacity=".07" />
            {PICTURES[skill]}
        </svg>
    );
}
