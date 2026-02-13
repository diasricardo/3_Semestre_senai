
const Aula03_Login = () => {
    return (
        <div style={estilos.conteiner}>
            <div style={estilos.cardLogin}>
                <img src="data:image/webp;base64,UklGRugLAABXRUJQVlA4INwLAADwNgCdASr6AFIAPpVAnEglpCYhMBK9KMASiWw7fIxJpMWz6TfuPyc9pqxP2/8M/Ixhy/Uc//7/7vPmr/rv+F7N/0r/m/V0/UXrxfuX6rv5v/dP1p95/0jftD7BX9o/4HWzegV5cn7e/ER+6v7S+2JeI35Xbh2BPPJ/Rf5b8bvQn4zp77gLu36X/y3mdpKdAD84+sj/eeWD654FCY+ZaQBlXcv/dJKUUndo3lUp6f/Z/l/Xn7VVwdcAeajzZFFZE3/wwUumJla0MCfbpv8uJCn2mjlKEH32irsLcBDlOl3XFVbH0PWQ7JxtB8+T6DM1l4s9VSX8c4/Q7HQAfsJqYlLomB7X4SJMM4OEtfKz6spU5+BNSzRih8Bt6kd2TkaoJuB+Y/KXh1J6FQ+u8FLJGcDw5boAG9IekxODO8bo9bmb8r1dyp0/87AUHmFmzxnDQ5jRvWGndIjTF7Fi54sEkGwPwehCJ6iPEZJUxjRPIzZpmveuSDJ5MJetK2XIQi146db22tXqSEgBoTvZfbNi1dx15ol42A65ncYrds6oQK1jJBIyZnhi/SAIFkhNwlJ9GcAKkgocHh2sj3TgSepDc23wAP7otKzs+mKFcvXJId6pPOnHr3VWk/vjV+n4wtsyt9f/3h/+4f/kCEL0/F/alaZEMgozHfxuLSABB0RUn9F83Y4BFejwv5W07LUlnrwkGMjbrhhxNKaqVnlsyU7I8YNUQPaWb+hVL/Z4cOYx8jya+4KoBtTG5Lb9CT5o9by73eQfwGTuXJb0JY1y3vVwLCbA/4oOkv253dTL3Fqe8DG15HCv2//+BohMiRcOosvNNCCJTeV9TXRZahg8UoFlCTBvLjSfIB1ZScAoL9sYp9/9gZgiRtIn/g5mik0I9923xVrP338tJwtAFp474aFsVovBZVrEpR6QSflls4S9Fq7NVicdT8ykOyujAtkArL7uOBYeqAZ6V1D3QqEwjAJNZAnpC8wbQeE13GcqDP3HjALM/Jd+EMHio+hBe66L/mSFUzmWbH1THWeCyJPzEJjplPYmiilk/DOBjGgUpcUpqCxib5pr8TDtIRtWA8wj9KdiSGn15XvSb23U5cJ6LXuv7uUj6dGn4PmlobpZObnya9sJe/BPdHRpSSoUoUfPdu7tNP2ANGXSK3+aMOeEgjiOCAq9v6tFLu4sRqUJKJ2W4h0p3ZmOV3NXhnrlzONk363F/vlDeBgtDDJP5B66l0fsWr8JT0pcDv+sUNJk4X0ixu+2y0fDU29bPDgXkpe7iVy4X/hFWwiObm5beHTKhKHmPJ9jNn/DtybPSsbVICYbfy3HnsKYRCFTFY4mirXhwABrSWpcTJ0MEbzQgCr3mzl8dSa2ZikCOPCpUVceWLDhJqCP2GG5zlAT1ko/KjBDUfBg9g/vbt4/gQVMlK3lDFPztoNL6L7ktzVo5zaEtuCUcTA9qJ5/cj62eYy9cgV2oZHOkEeSZIU4Gt78r/K8OD/JtSFMC1epxvWfm0omzucz33/nsimyUNL/mDQw/7b0vcDskNw0L4bBav1C6HqpM7hVh+qGHKu/l2949Q+qJ6SwRB9z7l4el4fHuvu48Kq12+P+JCtqod2wsNMhPat6lZxcs+b7ZioVETA/J9nvad+f9ZKL25Xw2QXzENr7R282XiSDCTYJRA/Ipf947aw2yiZtgENnz7+zhwHOAaEMqiFTuW7AY3cn/mblzREmbNyMO8dnxCSgRYqsLVyLPr3QJrVgX1NGIhh1lRS5hykzj+jNrDFTZ7lzy394l7tRHcubxfywerQWCVMmWOwVFziQZUCOufmPqh1SgRmHAvjXPo/RbfG6rasDjcOBO/7PhgLIy1boPf40Tv2frjfAGjoHQ2pQafr7DgbvEqdeGu+2kBlgD09M58OtQvUps3Alp4J28qDJ1W4lHBzNuPkdACe4QHez8ykOvmY1/wmPQEHD9frpwJB1icgJiG98BPou+DpntDA++Vx3tFhjmn31f5+FDlugdJ9ucL+fZ7cIx9OyuoCnB4+bQae3oClrmBqbmvF5bUeaiIAKOF/imQr3w4OLWtR1zZlflJaNd6CPrS+Ge6tQHfTLAZOQ8Asnd7BcFA1NZ/8329ZsKHSq7MqKzVuWZbzL+ndd0woGNvQxKGE3pG8iJNeB8Ip4DjB9BJb9sXvb4i4x/B92xC7Y/yJTkCcXLS/I3J1JaGXHjybVmto9UUW9JSutHWkgqoCSGk8/7IDgW9N0pmni410sLVisqN7MM1mAqCZ8hDE8cEaInS+D+p1yAiODYqK4ZLjVZdC8p92aMqkV1ZaotIuhUU93JbYYWVAAR772B+ZAUn9cwE+Vq0Z+UHNh9IuOECG/CvBgh9pn0gzKd9w2mFzhDm5+UJyomJ/p0fY4cP8nCwtvoT513QrSK+cIwPnkpNHkmyWQFudU4mXc11Ps7afV3tmgq3KBe9AScB3+gvowiQOI8l6VGLxmGT/0WudL5HtOJTh8xyiq2Y91aFzfC+aGxZVtgfmpOOHVZhcDNZyAGB/llU7fwhv4kJ58Vf8ncQMsOSczxa34cvscXMDY0ugch9IjDwNYpvvzKziQLWIzWHi+DFJqjB83n6tY9uvqYqCOg6BHO9d8GTvLGDLDEA1ULAoUlfs2MDr2+4fHZTyONPUSMoqKno5e0qDK9ku3MwCb1oyLxoineDiNsaZ/a7JmGt2+ZB29xrSOwzCtPWRuZvz7DL971X++koAdHzRSpSEQvrDKU1F5aj5J1J1tt7yXqDBOudr8mApPa19ORwwIwtJwkPwSZS6W2jYKZiBNfaQla0YG8ZwQbhVByJRf8DzQG4Co3VTr0a//kTGHRNsCuL8Fi27VSZC5bil8IYkxrrAAXAK2eLIOF7iiD1+pwrbX2tu2y2Kx3nXRvRwfvM4YLuKbTkGayPZrnOpSJA2Rfj9BZ4+6nO400vb9z9u32qfrP+PFxtRk3lZQY0h5tIZei6hZgS926Ax61ErPdtM2VoGuBIrK1OsDUiK7qXncO26L33oiXNeg1Ygro3wyhzKppROGGCpYTAT/pBQ+Hmj/HYAjwuKZcsOOgbAy39lCVGa9FA2mx+JD4qnNb+pjVZsnLcvyyaONKIQQdHwnHurVvkhKsAa7a5EoVMFp3pHbbiKdsVp7yzsgKmUkzCrsV1UwuzLO8o6AT5smrB07i/+hBSedKZj+hb86J6RzjNl4zJE85vqvOaJbEptdAeYw+KSQymZQITt+8mkLNIyOIu3/n4lJreQTQlGg4pETpbLcYYBgbXY6aG67NyoGb3Dt/KFrYraiBmh8Agr2Bzl8hQW6b0hg2z0ud3rKtY+pAwjs1W8dvtgMo0HqhuR97dgLwosMPoNGCN/791A+1cL3dpw6js/GvJwgbXSS+bBR8ql/BRGBdf7m0jsbq1genwAKPHtHixTrcxvWAIocbK0KnInZEz5tvdjpJ5ySurXdLxrXCsQmBgTBL9dBWT1IL3IPUUHKwDG3Kdou7Q1XMMvzEbP/IdHnlQMkS1bZkjWTd+3zIAyXofUkYXTZzvSBRD+KJ7pyREtbxchn6QKDoDtABgyPeqx5uIleml6/9Y0++djvg9OG1OJ14ZwL4oujvfq25Q9dvziwVpzxA+MLJjvBVCGU+TQsnEqarSXsN6SRJvUe7BJzb90d98emEZCVnsA7oGTBXLTsjHvqQIKvKyYNGrFaIVYRyjKRDRWQxlRopZ+bl6vhBwzajDTuq0ae5zE2ppiKkZBQ9D86Q94Yae4XKq1XyxeftjuQVtTTrVCxH4HGYRMsyWD0ZJiqcPfGLXJk4zn4jIXPDMIC+TtlXlmcX2ZdhuQ96qeaOV+v+v7aqI44JS2P9Xqcuo/jakKunLTEipkMBGYUdsLkMx/2D4y52uUThe2jSrvHBkZKTHqAyz5G+Qcl2CwuaDguH5VgIG/fcljRllszFB7YCL2aqQg8HGZR9IZcAbHHBs+PC4EZcm9cPnwUQw0JrO6kndSSDsBXxw4LoW3/gAqyG1dYjuuozAAWhLAB6TLgTGm70BKiE5GmBoBbD6GxOUAwAAA=" alt="" />
                <h1 style={{ textAlign: 'center' }}>Login</h1>
                <label htmlFor="">Email</label>
                <input style={estilos.input} type="text" placeholder='Digite seu email' />
                <label htmlFor="">Senha</label>
                <input style={estilos.input} type="password" placeholder='Digite sua senha' />
                <button style={estilos.button}>Entrar</button>
            </div>

        </div>
    )
}
/** @type {{ [key: string]: import('react').CSSProperties }} */

const estilos = {
    cardLogin: {
        display: 'flex',
        flexDirection: 'column',
        width: 300,
        border: '2px solid rgba(85,84,84,0.11)',
        borderRadius: 10,
        padding: 30,
        boxShadow: '0px 4px 6px rgba(85, 84, 84, 0.65)',
        gap: 5,
    },
    input: {
        border: '1px solid rgba(85,84,84,0.11)',
        borderRadius: 2,
        padding: 2,
        boxShadow: '0px 2px 5px rgba(85, 84, 84, 0.65)',
    },
    button: {
        backgroundColor: '#e30613',
        color: '#fff',
        padding: '10px',
        fontSize: '1rem',
        marginTop: '4px',
      boxShadow: '0px 2px 5px rgba(85, 84, 84, 0.65)',
    }
}
export default Aula03_Login
