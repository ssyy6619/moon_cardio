///|
/// Multi-record clinical regression tests using 10-second excerpts (3,600 samples @ 360 Hz)
/// from PhysioNet MIT-BIH Arrhythmia Database Records 101 & 119 (ODC-By 1.0).
/// Attribution: Moody GB, Mark RG. The impact of the MIT-BIH Arrhythmia Database.
/// IEEE Eng in Med and Biol 20(3):45-50 (2001);
/// Goldberger et al., Circulation 101(23):e215-e220 (2000).

///|
test "real PhysioNet MIT-BIH Record 101: sinus rhythm QRS, morphology delineation, and SQI" {
  let hea_101 =
    #|101 2 360 3600
    #|101.dat 212 200 11 1024 955 -11656 0 MLII
    #|101.dat 212 200 11 1024 992 -26016 0 V1
    #|# 75 F 1011 654 x1
    #|# Diapres
  let dat_b64 =
    #|uzPguzPguzPguzPguzPguzPguzPguzPgvjPiwDPjwDPevzPcvjPevzPiwTPgwzPexDPbwTPZwDPb
    #|wTPbxDPdxjPYxjPaxTPXxjPZxTPdxzPdzTPa0jPY2DPV2TPW4DPW4DPa3zPU2DPT2DPP1jPR1jPV
    #|1zPT1jPR1jPQ1DPPzjPTzjPVzjPXzDPXyzPXyTPZwzPawDPdvjPcwDPcwDPYwTPYvDPbujPcvTPd
    #|wDPYwjPYvTPXuzPXujPYujPZuTPVujPVujPUtjPVuDPUuzPUvzPUvzPUvTPStjPPsDPRsDPSsTPS
    #|ujPQ1jPQ/jPQMTTPajTOqjTH2TTB1TS1ozSwYDSuKjS3/jPF4zPS2zPY0DPYxzPVxzPXxzPZxjPc
    #|xDPavTPYuDPYuDPbszPcsTPZrTPWqjPSqTPTrzPYrjPXrzPWrTPTqDPTqjPWrTParDParTPTrDPS
    #|qjPPqDPRqzPTrTPTqzPQqjPOqzPOrTPSrDPUrTPSrDPRrDPQqTPTrTPWrTPYsDPbsTParjPWqzPZ
    #|rTPcrzPdsTPcsDPZrjPYrDPbrjPZsTPZtDPWsjPVsDPUrTPWrDPXszPWtTPUtDPXtTPVtzPWujPW
    #|ujPVujPUvDPRujPPujPOvzPNwDPQwjPOwjPPwjPQwzPQxzPOyjPQyzPPyzPSzTPR0DPS1DPT1jPW
    #|1zPX2jPX3TPY3TPX3zPW4TPY4zPY5jPY5zPV5TPT5zPT6jPV7jPV6zPT6DPQ6DPM6DPN6jPR6jPS
    #|5jPS4DPP3zPN3jPQ3jPT3DPV1zPR0zPM0TPLzzPOzjPQzTPRyzPRyTPOxzPMxTPPxjPVwzPVwTPT
    #|vjPOvDPTvzPUvzPawTPbwjPbvTPYuTPXuTPatzPduzPduzPavjPXujPXuTPbvDPcuzPZuzPWujPT
    #|ujPTujPYuzPavjPXvDPVujPUuDPWujPavDPavjPVwDPRvzPRwDPRvzPXwDPXwTPTvzPSuzPQujPR
    #|vjPVwDPYwzPUwzPWxDPUwDPWvzPZvzPbwzPbxjPbwzPYwDPavzPdvzPewjPbwjPcwjPbvzPawjPd
    #|wjPdwTPbwjPZwDPWvjPYwDPYwTPZwTPVwTPVvDPWvDPWvzPYwjPYwzPYwDPXwDPUvjPTvjPQvTPQ
    #|wDPRwDPQvjPPvDPPuzPRvTPTwDPRvjPRvzPTwDPUvzPWvzPXwTPWwTPbwDPZvTPZvTPavzPcwDPc
    #|vjPfvDPcujPavjPavTPbvzPYwjPXvDPXuTPUvTPWwDPVwzPXwjPWwTPYwDPWujPTwTPYwDPZwDPX
    #|wDPVwDPUwDPOwjPUwjPTwTPRwTPTwjPSxTPTyDPTyDPRxjPSxTPTxTPRxzPUyTPV0DPW1DPX1TPX
    #|1TPb3TPc4zPc5DPb4jPd2zPb1jPa1TPb1TPa1zPa1jPY1TPY0TPVzTPWzjPXzjPV0DPWzTPTyjPV
    #|yTPUxDPUxDPUvzPUwDPTvzPTwTPSwzPQwzPPwTPSwDPQuTPMujPOujPOvTPNwDPQvzPNvDPPujPP
    #|vzPTwzPUwjPZvzPUuDPVuTPUuDPauTPduDPftjPayjPb7zPbGzTbTTTbijTVvTTLzDTAsjS2eTSy
    #|RTS5FzTC9TPL5DPS2zPW0TPZ0DPZzjPYyjPVxDPTwTPTvDPWtjPVtDPTrzPOsTPOszPRtTPXtzPV
    #|tTPSsTPPrTPPrDPSrzPYsjPXrjPXsDPVrjPZsjPesTPdsjPdsTPbrTPaqzPcrDPdsTPgsjPcsDPa
    #|rzPYrzPZsTPYszPYszPaszPXsDPXrzPYrzPYsDPasjPXszPXsDPUrTPUrzPVsjPUtTPStjPRszPS
    #|sDPSszPStjPTuDPTtzPRtzPTtTPTtDPSuTPTvDPVvDPVvTPXuzPZvTPZwDPbwTPbvjPcwTPYvjPa
    #|wTPcxDPeyTPdzTPe0DPbzTPZzzPX0TPb1DPX1jPZ1jPU1TPV1zPV2zPW3jPV4jPW5DPV4zPS5DPS
    #|6TPT6DPS5zPP6TPN5jPK6DPN6DPO5zPO6TPQ5jPO5zPM5zPN5jPQ5DPT4DPV3jPT2jPU2TPX2jPZ
    #|3DPb2TPb0zPb0TPa0DPc0TPf0TPf0DPgyjPcyTPbyDPZyTPcyTPdyDPaxDPZwjPZwjPZwzPbxTPf
    #|xTPcwjPYwDPYwzPYxDPaxTPbwTPawTPUwDPSwzPWwzPWxTPYwjPXwzPTxDPSwzPUxDPYwjPcxTPb
    #|xTPXxTPXxjPbxzPgyDPgyTPeyTPexzPexjPiyTPjyDPiyjPexzPdxTPdxTPgyTPiyjPfyzPeyzPZ
    #|yjPayzPbyjPfzDPgzDPdyzPbxzPbxzPdyTPdzDPbyzPXyDPUxzPVyDPYyzPZyzPXyzPWyzPVyzPW
    #|yjPZyjPazTPZyzPYyDPYxjPbyDPfyjPiyjPhyzPgyzPdxTPfyDPhxzPkyzPhyzPhyDPfxzPgxzPi
    #|yTPiyTPeyTPcyTPYxzPcxzPeyjPgyzPcyjPayTPbxzPayDPdyzPgyzPcyTPbyjPayTPYyTPXyTPa
    #|zDPayzPWyTPTxzPTyDPWyDPazDPYyjPXyTPVyDPUyDPYyjPdzTPf0zPf0TPdzzPd0DPi1DPk1jPj
    #|1TPi1DPi0zPg0TPk0jPo1DPk2jPh3DPd2zPb4jPh6TPj6zPh7DPd5zPZ4jPa4TPc4jPf4DPd3TPc
    #|2zPX2DPY2jPd2jPb3DPY2TPV1jPR0zPS1DPW0zPX0DPX0DPUzDPUxjPSxzPXyDPWyzPWyTPYxTPW
    #|wzPYxTPexjPgyTPgxzPexTPdwzPawDPhwzPixTPhxDPgwzPbwzPcxTPexzPixjPhwjPcvDPctjPb
    #|tzPgxjPg4jPgDTTfOzTcbDTaqDTY2TTV6TTL0DS9mTS3YDS6LDTCAzTQ8DPY6TPa2zPW0TPUzzPY
    #|0TPa0DPczDPcxDPauzPbujPgtzPiujPhtzPitTPhsjPjtTPmtjPmtjPltTPkszPisjPisTPlsDPm
    #|sjPjsjPgsDPhsDPhsjPfszPiszPgszPhsTPgrjPhsDPgsjPiszPgsTPgsTPerzPbrzPcsjPctDPc
    #|tDPasTPasDPbrjPbsjPdszPetTPeszPcsTPfsTPhsjPhtDPiszPlsjPmsTPlszPntTPntzPptzPo
    #|tjPmtjPmtzPmujPovDPmuzPnuzPjuDPhujPhwDPjwzPmxjPkxDPixjPgxTPhyDPjzTPm0TPizzPd
    #|zzPb0TPb0zPe1zPg3DPf3DPc2jPb3jPb4TPh4zPg5DPe4jPc5DPa4zPf5TPh6jPk5jPm5zPi5jPi
    #|5TPj6DPk6DPk6DPn4zPj3zPi3jPk3TPo3TPo2jPm1TPi0zPh0TPizjPlzzPlyzPiyjPhxTPiwTPm
    #|wzPoxTPoxDPnwTPjvzPhvzPivzPlvzPjvjPgvDPfuTPeuDPgujPjvTPluTPhuDPftzPgtzPjuzPn
    #|ujPouDPquDPnuTPpujPpuzPtvTPtuzPstzPptTPptzPuujPvuTPuuzPrujPnujPnuTPruzPqvjPo
    #|vzPnvjPkujPjujPnujPqvDPovDPoujPnuTPjuzPlvTPmvjPjvDPkvDPdujPcvDPivzPlvzPlwDPj
    #|vDPfuTPfuDPguTPluzPovjPlvTPkuzPkuzPnujPovjPsvjPtuzPsuzPpujPrvDPvuzPyuzPwuzPp
    #|ujPnuzPpuzPtvTPruTPquDPqtzPktzPkuDPoujPruTPquTPpuTPnujPmuzPrvDPpuTPptjPltDPj
    #|tDPktTPmtzPmuDPkuTPhuTPftzPgtzPluzPpvDPouDPjszPitDPiuDPquzPruzPrtzPrtTPqszPq
    #|uTPuujPyujPwuDPstjPrtjPsuTPxujPxujPttzPrtzPpuDPqvTPrvzPuvjPrvzPrvjPqwTPpwzPt
    #|wjPvwDPsvzPnwDPmwjPmyDPryzPozzPn0DPj0jPh0jPj0zPp1DPp0TPnzjPkyzPfyTPizTPmzDPq
    #|zTPqyjPoxDPqwTPswTPtwDPvvzPwvTPuuTPstzPttzPvtDPusjPssDPrsTPstDPstTPtszPsrTPq
    #|rDPprDPpqzPrrTPtrzPtrjPsqzPpqjPprjPqsTPrsDPprDPkqzPkqTPlpjPnpTPqozPrpjPnrjPl
    #|yzPl+zPrKTTsXDTqjzTlwzTe2zTayjTXlzTWXDTVJjTW9jPc2zPl0zPvzjP0yDP0vzPxujPuuTPu
    #|ujPxtzPxszPxqzPwpzPupzPupTPtpjPupTPuoDPunTPsnzPsoTPvojPvojPwoDPtmzPpnDPmnjPm
    #|oDPmnTPmnDPmnjPknjPloTPlozPmoTPloTPknzPlnjPloDPooTPpozProTPtnjPuoTPvozPxoTPx
    #|nzPynzPxnzPyoTPxojPzozPyoTPzoTPxoDPvojPvoTPvpDPrpDProzPrnzPqoTPsojPspTPsozPt
    #|pTPspDPspDPspTPtqTPrqTPpqjPlqTPkqTPkrTPmrjPmsDPmsTPmrjPmsDPktDPnuTPmuTPotTPo
    #|uTPnuzPpwDPrwzPsxjPuxjPuyDPryTPtzTPt0TPu0TPu0TPtzzPu0DPt1jPs2TPp3DPp2jPo2TPk
    #|2jPl2zPo3TPo3jPo3DPo2zPl3TPl2jPl2jPm2TPn1jPk0TPfzDPhzTPgzTPjyjPhxTPgwDPfvTPg
    #|uzPkvzPmvjPnuTPktjPjtjPltTPntzPstTPvtDPssjPsrjPsrzPvrzPvsTPurjPurDPurDPurjPv
    #|sjPusTPtrzPurTPrrDPrrTPqrjPprTPorDPqqzPpqzPqqzPrsDPrrzPprTPqqzPqrDPqrDPorDPm
    #|qjPlqjPjqjPhqjPkrzPkrzPjrzPjrTPiqjPjrDPmrTPkrjPjsDPjrTPlrTPnrTPprjPrsjPrsjPq
    #|sDPsrjPrrTPtsTPuszPssjPsrzPtsTPrsDPrszPrtDPpsjPnsDPnrTPmrjPmsDPnsDPmrjPnrDPm
    #|rzPmrjPnsDPnsDPnsTPjsDPjrTPhrDPirTPkrjPjrDPhrDPhrDPhqjPjrTPhsTPhsDPhrzPlrDPk
    #|qTPnqzPmrDPqrTPqrzPprjPoqjPsqjPtsTPsrjPtrDPrqzPqrTPnrzPqrjPrrzPprTPprTPmrTPl
    #|rzPnszPnrjPorDPmqjPmrDPlrjPlsDPprzPnrDPmrDPhqjPirTPgsDPhrjPirzPgrzPgrTPgsDPg
    #|rjPirjPirDPgrjPhrzPisjPjtTPltTPmtTPntTPqtTPqtzPquzPtuzPsujPstTPrtjPpvTPrxjPt
    #|yjPtzjPr0TPp0zPn0zPo0zPnzzPlzzPmzDPjyjPjyTPlyjPmyTPmxjPkwjPgwTPewDPhwDPgvjPh
    #|uTPdtDPbsjPdsTPcszPdsDPesDPcrDPcqTPcqzPdrjPerDPirDPhqjPhqTPiqjPkrTPmqzPlqTPm
    #|qDPkqzPmqjPnrDPorjPorDPoqjPkpTPlpDPkojPknjPkoTPjrTPjyjPj9zPkJDTkVjTlkDThxDTc
    #|3DTW0DTOnjTGYDTEIzTG8TPM0jPSyDPcwzPeuTPctDPasTPcsTPcsTPesDPcqjPapTPcojPdnzPd
    #|nzPfnzPfmzPgmjPimzPjmTPnnDPmnjPmnjPlnTPlmjPmlzPmmjPpnjPknjPjnzPinjPkmzPjnDPi
    #|nzPknjPjnjPinTPfnzPgnzPjnzPgnzPgnjPdnjPgnzPiojPhojPdoDPcoTPanjPanjPeojPgpTPc
    #|pjPbpTPYpDPbojPepDPepTPfpzPdozPbojPepDPipjPjqjPkqTPhqzPiqjPjqTPlqjPnrDPmrDPi
    #|rDPiqzPirjPlsjPjtTPitDPgtjPgtjPetDPgtjPguTPfuzPfuTPbuzPdvDPcwTPdxDPcxTPZyDPY
    #|yDPWyjPWzjPZzzPWzzPT0TPV0jPU0TPW0zPa1zPY2TPY2TPV2TPV2DPX3DPb3jPb3jPa3jPX2zPY
    #|2zPZ3TPh3zPi3zPh3DPd3DPZ2zPf2TPh1zPi0jPj0DPezzPayzPdyjPhyjPfxzPewzPbwTPbwTPd
    #|wTPhwjPiwTPgwDPcvTPbvDPcvDPgvTPfvDPcuzPZuDPUtzPYuTPbujPeuzPcuDPYtTPWtjPbtjPc
    #|tzPfuDPetzPYtTPbtzPeujPgvjPiuzPjujPgujPfujPguzPlvjPqvTPnvDPluTPitzPjvDPmvjPn
    #|vTPlvDPhuzPcuzPgvDPhwDPhvjPhvDPfvjPevTPcvTPfvjPivTPivTPevTPcvTPavzPawjPdwTPb
    #|vzPXwDPYvTPWwDPZwjPbwTPcwDPZwDPWwDPXwDPYwjPcwDPfwDPevjPgvDPdwDPjwjPiwjPivzPj
    #|vTPfvTPhwTPjwTPlvjPjvjPkvjPivjPgvjPgwjPgwDPfvjPgvjPevjPfvzPgwTPewDPgvzPfvjPe
    #|vTPgvzPhwzPfwTPfwDPcvjPbvjPbwTPbwTPawjPZvzPXvzPZvzPZwTPdwjPcwTPawDPZvzPbwDPe
    #|wTPfwTPgwjPhvzPevjPjvzPmvzPnwjPlxDPkwDPhwDPivjPmvzPowjPmwDPkwTPgwTPgwDPhvzPk
    #|wjPkwzPiwjPdwDPbvjPfwTPhxTPjxjPixjPdwjPexDPgxzPjyDPjyDPfyTPbxzPbyTPbzjPe1DPe
    #|2DPe2DPa3DPZ4TPc5jPi5zPe5jPh3zPd3DPa2jPf2TPh2jPk2DPk1TPh1DPh0zPj0jPn1TPm0TPn
    #|zTPlzDPjxzPkxTPnwjPowjPnvzPkvTPjuTPgujPhujPkuDPmuDPitjPetTPduDPiujPnujPltjPi
    #|szPeszPdtTPduDPetjPdtjPbtjPZtTPYsjPbszPdrzPgqjPgqjPdrTPbxDPe5TPgDzTiNzThZzTf
    #|nTTbwzTayDTUpDTMajTHNTTIADTO2DPXyjPkxDPqvTPptjPntjPouDPktzPksjPlrTPjpTPioDPh
    #|ojPiozPloDPmoTPknDPjnTPjnzPhnjPhnjPjnDPjmTPgmTPfnDPcnzPcnzPgnjPfmjPemDPfmDPf
    #|mjPgnTPdnjPcnDPdnDPgmTPhmTPhmDPimDPlmDPklzPomzPonDPnnjPlmTPmmTPklTPomjPrmTPq
    #|mTPolDPokzPnmDPpmjPpnzPpnzPnnTPjmjPhlzPlmjPnnDPqnTPmmjPimzPjnDPioTPmnjPooDPj
    #|nzPgnTPbnTPcnTPgnTPgnjPhnTPenzPaojPbpjPgqDPiqDPhpjPdozPbpTPipzPirTPlrDPnrjPj
    #|rTPjrjPksTPqtjPttzPsuTPpuDPltjPkuTPowDPrwzPpwDPlvzPhvjPgwTPjxTPkxDPkyDPgxzPd
    #|yDPdyTPjyzPjyzPiyjPhyDPexjPcxTPexTPgwzPgwDPawDPZvTPbvjPevTPjuDPguTPhtzPctDPd
    #|rzPkrzPnrTPnqDPkqTPipzPnqDPqrDPvqzPupzPopjPopDPppzPtpjPwpTPvozProjProzPqqDPr
    #|qDPspDPqozPmozPkpTPmpTPqoDPqnjProDPooDPlmzPmnzPqpDPtpTPpozPkoDPgnjPhozPlqTPk
    #|qjPmpTPhnzPenjPkpDPnpzPnpjPnojPknzPmojPnpjPupzPuqDPvqzPspDPspDPspTPwpTPypTPu
    #|pjPspDPrpTPtqDPxqjPuqjPqpzPnpjPnpjPopzPtpzPupDProjPnpDPoozPqpjPupzPuqjPrpzPl
    #|pDPkpDPmqTPnqDPoqjPlqzPfpzPlpTPlozPqozPoojPlpDPlpTPnpzPqpzPspTPupjPtpzPspjPs
    #|ojPxoDPzpTPvqTPuqDPrpjPtojPwozPypzPupzPqozPqojPpozPsozPtozPuoTPpoDPooDPooTPs
    #|oTPspTPspDPpojPooDPpoDPppDPqpDPopDPopDPnpDPkojPmpjPoqDPnrDPnrTPlqzPnqzPqrDPs
    #|rzPrsjPssDPurTPusDPytzPywDPzxjPxwzPuuzPxszPvuzPwvDPvvzPwujPvtDPssDPrsjPqtDPq
    #|sDPrrzPqqjPqpjPqpTPrpjPspDPsojPuoTPonjPloTPmojPnozPnozPpoTPmojPjpTPlpDPnmzPk
    #|kjPnkjPklTPmnDPpozPspjPuoTPtmjPrlTPtkzPvmDPxlzP1lzP0lDPwlTPxpDPzwjP18DP1JTTz
    #|XzTtnDTozTTl1TThqjTcZzTaKTTb7TPixjPttDP0rzP2ozPvnzPqmzPpmzPsmzPtmzPrlDPqjzPl
    #|ijPljTPokTPqkTPrkDPrjzPkizPnjTPnjzPrjjPokDPmjzPojjPqjjPukDPvkjPujjPxkDPwjDPt
    #|jjPyjTPzjzP1jTPyjjPvjjPqjDPtjjPskDPtjzPrkDPpjzPokTPokTPsjzPtkTPrkDPqjTPqjzPw
    #|kjPxlDPrljPmlDPjjjPkjjPnjzPmjzPokTPjkTPhkTPjljPnmDPqlzPrlzPolTPlljPmmDPtnDPv
    #|nDPwmTPtlzPrlzPunjPxoTPyozPyoDPtojPpojPrpjPupzPvqDPtqTPspzPopzPqqTPtqTPsrDPs
    #|sTPotDPkuTPnvDPnvjPouzPlvDPhuzPeuzPgvjPiwjPiwzPfxTPdxDPawTPewzPhyDPjxTPhxDPf
    #|wzPdwjPgwTPkvzPnwDPowDPlujPluDPrtjPutjPwtjPuszPsrzPrrjPsrzPurjPurTPuqTPqpzPo
    #|ojPppzPrpzPtqzPppTPlpDPnozPpozPuozPsozPopTPkpjPjpDPkpjPmpzPlpTPkozPjpDPhozPl
    #|pzPmqjPmqzPmpzPlqDPmpjPopTPpqTPqqjPrqjPrpTPtozPtqDPuqzPsrDPrqDPrpjPsqTPtrDPw
    #|sDPvsDPtrjPrqzPpqzPprTPorTPpqzPprTPorTPnrTPmsDPosDPrrjPqqzPmqzPirDPgrjPhsDPl
    #|rjPlqzPhqTPeqDPfsjPlszPntjPnuDPiujPguTPjsjPmrjPrpjPqpDPoozPnozPsqDPssjPvuTPr
    #|wzPqwTPmtjPpqzPsqTPqqTPorDPmsjPmtjPqtzPtujPotTPmsjPkqzPmrDPorjPmrzPjsTPksTPi
    #|szPjsjPhszPhtDPhtTPitzPkuDPfuTPeuTPhujPktjPmtTPltDPjszPmtjPouTPqtzPrtjPptDPo
    #|tDPptzPtvDPxvjPuvTPpuzPlujPnuTPpvzPrwjPrwDPlvjPmwDPlxjPqzTPt0jPt2jPp3TPm2zPm
    #|3DPn2DPk1zPi1DPg0jPf0TPhzzPlzjPlzjPizTPfzjPfzjPg0DPlzTPmyjPjyTPjyTPlxzPnyDPq
    #|wzPruzPptzPnuTPotzPqtjPuuTPqtTPrtzPnszPmtDPqtTPtuDPptjPntTPkszPjtTPltzPmuzPn
    #|tzPkszPjrDPkqDPmpjPotDPn1DPlAjTiQDThizTh2zThETXeEzXW4jTUljTRTjTSGDTb/TPh8zPl
    #|7DPl3jPl2DPm0zPq0TPryjPswzPruTPqtTPptDPrsTPstDPtsTPrrzPpqzPnrTPorjPprzPpsDPn
    #|rDPmqjPorTPorTPoqzPrqTPnqzPjqjPirDPkrjPlrzPmrTPirTPeqzPfrjPhsDPjsjPkrzPgrTPg
    #|rDPhrjPksjPlsjPksTPirTPhrDPksDPosTPsrjPrrDPorDPnrTPnrTPqsjPtsTPqsjPnsTPjsjPo
    #|sTPosjPnszPlszPisTPhszPjtTPmuDPltTPktjPiuDPjuTPjvjPmwDPowTPjwDPdvzPcwDPeyDPg
    #|zDPizTPfzDPdyzPazDPf0jPh1zPh2jPf2jPf2jPg2zPj4TPo5TPn6TPm5zPl5zPi6jPo6jPp6zPm
    #|7jPo7jPm8DPk8DPk7jPl8zPk7jPi7jPe7jPf7DPi6jPi5zPj5jPi4zPf3zPh2jPj2TPk2DPi1jPf
    #|0jPezzPczDPeyjPfyzPfyjPdyDPexTPevzPhwTPhwjPjxDPhxjPkwjPkwDPkwDPnwzPlwjPkvjPk
    #|uzPnuTPnvDPnvjPnvTPovzPnvzPlvjPnvjPmwDPlvzPkvjPkvTPjvTPkvjPkwTPkvzPkwDPkwTPk
    #|vzPkwjPlwTPiwjPjxTPgwzPfwTPdvzPcwjPewjPgwzPfxTPcwjPawzPexTPgxzPhxzPjxzPdxDPe
    #|wjPjxDPmxTPnyDPlwjPlwjPkxTPpyTPryTPrxjPoxDPnwjPkxDPpyTPnyDPmxzPgxDPcwjPhxDPk
    #|yDPlxzPjxDPcwzPewjPhxDPkxTPixjPdxzPbxTPcxTPdyTPfyDPfyDPdxDPdwzPbxDPexjPgxzPf
    #|yDPgxzPfxjPgxDPjxjPmxTPmxjPlxjPkxTPmxDPnxDPoxTPqxjPpxTPnxjPmwjPkxDPkxjPhxzPj
    #|xzPjwzPixDPhxDPhxTPgyDPhxzPkwzPixDPixTPgyjPhzDPezDPcyjPcxzPcyzPbzjPdzzPdzTPd
    #|yjPayjPYzjPd0jPe2jPh4jPg5TPh5TPl4TPl4jPn4jPl4jPl4DPh2zPk1jPj1zPm1zPn1TPm0zPl
    #|0jPj1DPk1jPj0jPjzjPixjPfxDPdxTPgwzPkwzPjvjPhvTPevTPevDPcvTPfvjPhwDPfwTPZvDPa
    #|vDPYwTPdwTPdvTPbuzPWujPYujPZvTPcvTPevjPfuzPcuTPeuTPitzPjvTPk1zPkAzTiQDTlizTo
    #|1zTnCTXjBTXY0TTRijTNSDTTFTTa/DPg9TPi7TPf4zPe2zPg1zPh1jPi0TPgyjPexzPdxjPjxDPi
    #|wzPhwDPcwTPYwzPZwjPauDPdqzPbojPZnTPYnTPZoTPbpTPdpjPepjPepTPcpjPfpzPhqzPlrDPm
    #|rDPkrDPjrDPjrTPnrTPmrzPmrTPiqTPhqTPkrjPnsDPnrjPmrjPhrDPerTPhrjPkrTPlrTPjrDPg
    #|rDPeqTPgqTPjqjPkqDPiqTPdqjPcqjPerDPgrzPfsDPfrDPZqTPYpzPbrTPerzPfrjPcrTPbrDPY
    #|qTPcrjPhsDPhsjPgsjPfrzPdsTPhtjPmtzPouDPnuDPluDPkvjPkwDPpwTPpvzPovjPkwDPiwDPi
    #|yDPkzjPk0TPm1jPi1jPe0zPf2jPh3zPh3jPh3DPd2TPc1jPf2DPj3TPg4DPa3TPZ3TPV3DPa3jPc
    #|3zPc4DPc3TPZ2jPZ2TPb2jPd1DPfzTPexDPevDPfvTPkwDPnwTPnvTPkuzPkujPiujPmuDPqtzPp
    #|tzPqtzPnuTPktjPltjPptzPotzPktTPgszPhszPktjPltDPmsjPirzPfsDPgrzPlrzPkszPjtTPf
    #|szPcsTPbrTPdsTPdtTPdtzPftjPesTPdsjPesTPgtDPgtTPhtjPhsjPjrzPlszPptjPpuDPouDPp
    #|tjPptTPnszPqtzPquDPruDPpuTPouTPnuzPnuzPmvDPkvDPkuTPktjPkuDPluTPkujPovTPlvDPk
    #|vTPhvTPjvDPjvDPktzPjujPdvTPcvTPevzPhvDPhuTPhtTPftTPduzPevzPkvzPkvDPitzPjtjPk
    #|tTPnuTPptzPstjPrsTPmszPluDPquzPqvzPswTPqwjPnwzPpzTPp1jPs0jPrxjPpuDPirzPiqDPj
    #|pTPmqDPkrDPjsDPjszPiuDPnvjPnxTPlxDPguzPesDPerjPftDPgtzPftjPbtTPdtDPgujPkvDPk
    #|vDPkvjPkvjPkvjPmwDPqwDPsvzPpvDPnvDPnwTPrxTPtzjPt1zPt3TPp2TPp1TPq1TPo1TPp1TPk
    #|1DPk0TPjzjPlzjPlzjPlzzPjzjPjyzPixzPlxTPiwzPhwjPfuzPftjPdtTPgtzPeuTPgujPgujPh
    #|uDPftDPetjPeuDPhuDPktzPmtTPjsjPjsjPltzPouTPruDPntDPktDPotDPqszPqsTPprjPppzPl
    #|qDPjtzPl3TPnEDTnRjTngzTjwzTe8jTa9DTWxzTRhjTMQzTKCTTQ6zPb5zPj3zPk1DPj0DPdyjPb
    #|xTPdvjPhuDPjszPdsDPcrzPdrzPerjPjqzPhpjPjoDPgnzPhozPlpjPppzPnqTPnqTPlpzPlqDPn
    #|qDPppDProzPpoTPnoTPmojPjpjPkpjPopjPlpjPhpjPhqTPkqjPjpzPmpTPjozPioTPhozPjpTPj
    #|pDPnpTPloTPhoTPgojPdpjPgqTPhqDPdqDPdpTPepjPeqDPfrTPdqjPcqDPdpzPgqTPfqzPirDPk
    #|rTPlqzPlqzPkrDPlrjPmrzPorzPorzPmrzPlsTPntDPptjPquDPptjPltjPmuTPmvjPmwTPlwDPj
    #|wDPkvzPjwjPlxTPixjPjxzPhxzPixjPkyTPlzTPg0DPh1DPe1TPb1TPg2jPe3TPd3TPc2TPb2DPa
    #|2TPb4TPe5jPe6DPg6jPc6jPf6jPg6zPk5zPk4zPk4DPj3DPk2zPn2zPo3TPr3zPm3jPl1zPlzzPp
    #|zDPpyjPoyjPmyDPkxzPlxDPlxTPnxDPnxDPmwTPlwDPivjPlwzPpxDPqwDPmwDPkwTPgvjPkwDPm
    #|wjPlwDPgvjPgvDPdvTPfvjPiwTPkwjPhwjPfvjPgvTPjvzPowDPowzPnvjPnvjPovjPrwTPtxTPv
    #|xjPrxDPpxDPnvzPsxDPuxTPtxzPsxDPowzPnxTPqxTPryDPqyzPpyTPmxDPmwzPpwTPqwTPtxDPo
    #|wjPlwzPjxjPkyDPoyzPoxTPmxzPgwjPexjPeyTPjyjPmyTPjyjPiyDPfwjPgxDPjxjPnxTPmyDPk
    #|xjPjxTPkyDPryzPvyjPuxTPswzPqwjPpwzPsyDPwxzPwxjPsxTPqxDPpxTPwxjPtyDPryjPoyDPn
    #|xzPmyDPoyjPrxzPqxTPpxTPnxDPkxTPpxzPsyDPqxzPmxjPixjPgyTPiyTPmyjPmxTPkwDPfvjPi
    #|wTPjwjPnxDPmwzPkwzPhwzPhxDPmyDPryDPsxjPrxTPpwjPpxjPsxjPvyTPvyjPuyTPrxzPpyDPu
    #|yjPvyzPvyjPsyDPnyTPozjPqzzPuzDPryzPqyzPozjPl1jPo3TPr4zPt6DPr6zPp6TPn6TPn5jPp
    #|6DPo5TPi5TPi3zPg3zPi3DPl2zPk1zPk2TPi1jPg1zPg1jPl0zPn0DPmyjPnxjPmxDPowzPqwzPr
    #|wDPtvzPuvTPqwTPswjPswTPswDPuwDPtvDPrwTPswjPrwjPqvzPpvzPnvTPqvzPnxDPpxDPnwTPp
    #|vTPpvTPnvDPpuTPptDPqszPqtjPoxDPl5jPmDjToOjTmbTTipjTg1DTc5TTUyzTNkzTHVTTJITTM
    #|+DPU4zPh4TPn3jPn2zPo1jPozzPryDPtxjPvwTPruzPstjPqsTPrqTPvqjPwqjPurDPsrDPspzPr
    #|qDPuqTPsqzPoqjPmqDPkqDPmqjPqqjPuqTPpqDPmpTPlpTPnpzPrqTPqqzPprDPmrDPjqjPkqDPn
    #|rTPqrTPmqjPlqTPjqDPkqTPlqjPnrTPlrDPjrDPhqjPhrDPmrjPrrzPtrjPrrjPpqzPorjPrsjPy
    #|tDPwszPurzPprTPrrTPtrjPxrzPwsDPurjPqrDPnrjPprjPssTPrsTPprzPnsDPmsjPotDPqtTPp
    #|tTPptDPptTPntjPntzPouTPlujPkujPjuTPgujPhvTPhwTPkwzPjxDPixDPhyDPiyzPizTPiyzPj
    #|zDPkyzPlyjPlzzPp0zPn0TPn1TPp1TPr1zPq2jPr3TPq3TPq3DPo3TPr3jPq4jPp5DPo4zPn4jPk
    #|4DPl4jPn3jPn3jPj3TPj1jPj0DPnzjPpzjPq0DPpzzPmzjPmyTPmzDPoyTPnxjPlwzPiwTPjvjPi
    #|wDPnvjPovzPjwzPgwTPhvzPivzPlvzPnvjPmwDPmvDPktzPlujPquTPwuTPvujPtuTPquDPpuTPt
    #|vzPywzPwwDPuvzPtvDPuvDPsvTPwwDPxvjPvuzPruzPqvjPqwjPswTPuvzPrvTPsuzPpvTPswDPs
    #|vzPsvTPsuzPnujPovTPmvTPowTPmwDPpwTPmvzPjwjPlwjPnwzPkwzPlwjPlvjPmvzPnwTPpxTPo
    #|xTPqxDPrwjPqxTPsxjPwxjPwwTPvwTPvwjPuyDPuyDPxyDPwwzPwwjPwvzPxvTPtvTPuwTPswDPs
    #|wTPpwDPrxTPrxzPtxzPpxjPrwzPrwjPowjPsxTPqwzPnwjPnwDPnwDPlvzPnwDPlvzPlwTPiwjPj
    #|wjPjvjPlwTPnvjPlwTPmvjPmvzPpwDPowzPswTPrwTPswTPuvTPsvzPuvzPvwDPuwjPuwTPwwDPu
    #|wDPvwjPuxDPsxTPrwDPsvTPrwzPsyTPsyjPryjPpyDPqwzPtwzPuyTPtyTPsyTPtxzPqxjPoyjPo
    #|1TPm2DPk2zPm4TPo5TPo4zPm3TPn2TPk1TPk0jPjzzPl0DPm0DPn0jPn0jPo0DPpzTPtzTPtyjPt
    #|yDPtxzPtxDPuwTPtvDPvvDPvvDPtvjPrvDPs
  let atr_b64 =
    #|B3AD/ChOAABMBDkFOwVBBVAFWAVEBTkFOQU2BUkFAAA=
  let dat_bytes = decode_b64_fixture(dat_b64)
  let atr_bytes = decode_b64_fixture(atr_b64)

  let header = @wfdb.parse_header(hea_101)
  let sig = @wfdb.decode_signals(header, dat_bytes, verify_checksum=true)
  assert_eq(sig.digital[0][0], 955)
  assert_eq(sig.digital[1][0], 992)

  let anns = @wfdb.decode_annotations(atr_bytes)
  let gt_beats = @wfdb.extract_beat_samples(anns, normal_only=true)
  assert_eq(gt_beats.length(), 11)

  let cleaned = @dsp.clean_ecg(
    sig.physical[0],
    header.sampling_freq,
    powerline_hz=Some(60.0),
  )
  let detected = @dsp.detect_r_peaks_pan_tompkins(cleaned, header.sampling_freq)
  let metrics = @dsp.evaluate_r_peaks(
    detected,
    gt_beats,
    header.sampling_freq,
    tolerance_ms=75.0,
  )
  assert_eq(metrics.true_positives, 11)
  assert_eq(metrics.false_positives, 0)
  assert_eq(metrics.false_negatives, 0)
  assert_true(metrics.mean_abs_error_ms < 10.0)

  let sqi = @dsp.assess_ecg_sqi(cleaned, header.sampling_freq)
  assert_eq(sqi.grade, @dsp.Good)

  // Verify clinical morphology delineation on real human ECG Lead MLII
  let morph = @dsp.delineate_ecg(cleaned, detected, header.sampling_freq)
  assert_true(morph.beat_count >= 9)
  assert_true(morph.median_qrs_ms > 45.0 && morph.median_qrs_ms < 140.0)
  assert_true(morph.median_qt_ms > 280.0 && morph.median_qt_ms < 520.0)
}

///|
test "real PhysioNet MIT-BIH Record 119: wide PVC beat detection and Malik ectopic RR cleaning" {
  let hea_119 =
    #|119 2 360 3600
    #|119.dat 212 200 11 1024 825 -6371 0 MLII
    #|119.dat 212 200 11 1024 930 802 0 V1
    #|# 51 F 1129 654 x2
    #|# Pronestyl
    #|# The PVCs are uniform.
  let dat_b64 =
    #|OTOiOTOiOTOiOTOiOTOiOTOiOTOiNTOiOzOlOzOmPjOnPTOuPjOrOjOtODOsNDOrMzOnMjOmLzOl
    #|MzOnMTOrNTOvNTOwOTOzOjO0OjOzOTOzNzOvNzOwNTOtNjOuOjOvNDOwNjO0NTOyODO2OjO1OTOz
    #|NjOxNzOtNTOsOTOuNzOtNzOsOzOuOzO2PDO3QDO6RDO2QDO2RDOzQzO0QzOyRDOzQjOvRTO0STOz
    #|SzO2TjO2UTO4VDO0UzOzVDOzVzO0VjOuVjOzWDO1XDOyXzO3ZTO6aTO6bzO/czO9dzO+ejO5ejO3
    #|fDO3fjO3gjO1hzOziDO0kDO3ljO6mDO5nTO4oTO4ojO2pjOwpjOvpzOwqTOuqzOwrTOwszO0tjO0
    #|tzO3tzO4ujOztjOxsTOvrDOtpzOuojOunjOvlzO0kjO0kTO1ijOzhTO2fjO4dzO2bDO3ZzOwYDOw
    #|WjOwVzOyVjO2UzO1UTO3UjO2UzOzUjOzTjOzSzOxRzOvRjOqQzOrQjOqRTOtRjOvRjOvRzOxRjOx
    #|RTOxRDOvRjOtQjOsRTOpQjOrQTOuQDOtQzOuSDO0STO1SzOxSDOySTOwRjOvRTOtQzOtSDOqSTOq
    #|SzOtTDOsSzOvUDOyUTOvUjOyUjOxUDOvUDOsSzOsTDOqSjOpTDOrTzOuUzOtVjOwVjOtVzOsVTOr
    #|UzOrUTOrTjOoTTOnTTOmTjOqTzOpUTOuUTOvVDOwUjOvUDOuTjOsTDOpSTOrRjOqRjOqSzOrSDOq
    #|UDOtTjOuTzOvSzOsTzOrSjOnTDOmSDOlRzOmSDOqRzOrSDOrSDOySzOyTDOwSTOuSDOuRTOqQzOn
    #|RDOoPzOmQjOnQDOnRDOrRDOrRzOsSjOrSTOuSDOrSTOoSDOnRjOmRDOkRDOmRTOqSTOtSTOsSzOx
    #|TTOtSzOuTDOrSjOpSjOrSjOnRzOnSjOrTjOtUzOwVzOxXDO3YDO2YjO3ZjO2ZjO2aTO2azO8cDO5
    #|eTO8gDO7hzO/jDO6kjO7kDOyjTOuhjOmhzOjgzOifTOjezOgczOgazOgZDOgVjOlUTOlSjOlSjOo
    #|RzOlRTOiQjOjQzOhQjOeQTOgQDOgQDOhQzOjRTOmRDOhQzOkQjOiQTOdPzOgPDOePjObPTOcPTOb
    #|QjOeQTOfQzOjRjOmQzOkPjOiQTOkQjOhQTOfPzOhPTOiOjOlNzOrODOwPjO9TjPJaTPPjjPTvTPM
    #|+DO5QDSchTR5vTRL3zQf8ST16yTZ0CTOpCTLWiTT+iPflSPrSyP+JzMRKjMmPzM6WjNObTNidjNw
    #|cjN+aTOJWzOQUDOaSDOdQTOdQTOePzOfQTOiRDOlRTOnQzOsRjOvQDOwQzOxPzOwPjOwPjOuPDOu
    #|PDOrOzOvPDOvPDOvPjOzPzOzPTOyPjOzPDOyPTOxOzOvODOwNTOuOjOuPjOyPjO0QDO2QDO6RDO5
    #|QjO6QjO5PTO3PjO0PzO0QjOwQDOyQTOyRjOzRTO4STO5SzO3SzO1TDOzSjOxSjOxSDOuTDOxTTOv
    #|TzO1TzO4UzO4WTO9WzO9XDO7XjO4XTO5XzO5XjO4YDO6ZDO7ZTPAazO7bzO/dzPAezPBfjO/fjO+
    #|fjO9fjO/hjO9ijO5kTO8lTPAnDO/nzPBpTPCqjPArzPDrzO8sTO7sTO5szO3tTO3tjO0uDO2vDO4
    #|vTO4wzO7wjO3uzO2tzO3tDO2rzO1qzO0pTO1nzO4mTO3lTO6kzO+jDO8izO/gzO/fzO6dzO5cDO1
    #|bTO0ZzOzYzO1YDO0XzO2XzO2XzO1WjO0WzO1WDOzUjOwUTOxTjOyTTOtTjOxSjOxTDOyTDOxSzOz
    #|TjO1SjOzTDOzSjOvSTOtSTOvRjOtRzOqSjOvTTOwTjOxUjO1UzO0UjOyUTOwTzOxTjOuTjOvUjOt
    #|VTOxUzO0VjO2VTO6VTO6VjO7VTO9VjO/VDPBVjPFWjPIZjPSdzPZkjPdrjPYzzPJ7DOuDzSQLzRy
    #|WTRQfjQvpzQM1CTf/CSyICWKQiVjWyVKbSU/eSU3fiU1fSUydyUzbSUzYCUzTyU3OyVDMiVSLiVp
    #|NiV8OCWPNCWjMyWzISXFCyXZ8CTm1STzsiT/jjQQYDQfJDQy3TNFmDNUXjNpPTOCLzOWKzOoLjO1
    #|LjO6KzO4IjO6GTO7DDPCBzPGAjPPAjPTADPb/DLd+DLa9jLe7zLa7jLb6jLd5TLd5zLh4zLj4zLq
    #|3zLt4TLs3zLs2DLv1jLs0zLtzDLvzTLwyTLzyzL1xzL8xzL+xkIGxkIIxUINw0IOw0IRwkITwEIT
    #|vUIVvEIeukIjukIpt0IsvUIzvkI6vEI7vUI+vkI7v0I8ukI7uEI5sUI8rEI9p0I+o0JCoUJHnEJO
    #|lUJVh0JZgEJVc0JaZUJZWEJdTEJkQ0JnPkJqOkJzNUJxNEJ0M0JvMkJqMUJnM0JkNUJhN0JfN0Jb
    #|PkJZREJXTEJRU0JQV0JGXUJBZkI5bUIwcUIpfEIfiEIXk0IOnkIKrEIGujL+xTL60TLx1zLr3jLk
    #|5DLe6DLU7jLS9jLM+jLJ/zLFBTPICjPFCjPGETPEETPDETPBDjPADDO6CTO5CjO2DDO4CzO5DTO7
    #|DjO7FTPAFDPAEzO+DjPBEjO9EDO8DzO7DjO7DjO5DjO8DzO8EzO/ETPBGDPCFTPBFzPAFjO/FjO+
    #|FTO5FTO4FzO5FTO7GTO9GzO9GDPAGjPDHDPBGTO+GTO9GjO/HDO5GzO9GTO5GDO8HTO/HTO/IDPB
    #|HzPAHjO+HzO/HjO4HTO3GzO3GjO4GzO1HTO2HzO6IDO7JDO+JTO9JDO8JDO6IjO4IDO5HTOzHTOz
    #|HTOxHzOzHzO1JTO1IjO5JTO3IDO0HDOzITOyHjOyJDOwIDOvHjOvHjOyIDOzIjO0JDO1JjO0JDO2
    #|JTO0JTOxJDOxHzOsIDOvHjOtITOuIzOwJDOwJzOyKTOyJzOsJjOwJzOtJjOpJDOrJjOrJTOrJDOw
    #|KDOvKDOwJzOwKjOyKDOyJzOtKTOsKjOvKDOrJjOqJzOpKDOrKTOrKjOuKzOvLTOtLjOvLjOtLDOs
    #|KzOsKTOqJzOqJzOqKTOqKDOuKTOwKTOyLDOyLDOwLjOwLTOtLDOsKjOpKTOoKzOmKjOpKjOoLTOs
    #|LjOuLjOqLzOuLTOuLTOrLDOqLDOrKzOmKjOqKjOnKTOsKzOsLjOuMDOsMDOsLzOqLjOnLTOmKjOh
    #|LDOkKDOjKDOiKjOjKzOqLTOrMTOrMDOsLzOqMTOrLjOlLTOiLDOhLTOiKzOjLjOlKzOmLTOkMTOp
    #|LzOoLzOoMTOkMDOkMDOfLzOdLzOeMDOjLzOmMzOqNjOrNzOtNDOqNTOuMzOoMjOlLjOiLTOjKzOl
    #|LzOnNDOmMTOpMzOsNTOqMjOmNzOqNDOmMzOmMjOhMjOiMDOjMTOpMTOnNTOpMjOvODOtOTOsOTOs
    #|NzOnNjOnMTOlMDOmLzOiMTOmMjOlNjOnNTOrODOrODOoNzOpNjOnNDOmNDOlMTOiLjOjLzOmLjOo
    #|LzOqMjOqNjOuODOtNjOrNjOoNTOlMzOkLzOiLzOkMDOkNDOmNTOoNTOoNjOmNjOqODOnOTOmNjOm
    #|NTOmNDOkMzOnNDOlNTOqNjOoOzOsPDOrOzOtOjOrOTOmNTOoNTOmNDOiNjOjNTOnOjOkOzOoPjOo
    #|QjOpRjOrRjOtSTOsSzOsTTOwUTOxVDOyUzO3WjO6XzO5ZDO+bDO+dDO8ezO7gjO1gzOufTOqeTOj
    #|czOedDOjdzOfdjOfczOkcDOkZjOiXDOkTzOkQTOgOTOgNDOfNTOdNDOeNDOfNTOfOzOfPDOeODOh
    #|OTOgNDOdMTOdMjOXMTOWMjOXMjOYMTObNjOcODOgOjOjOTOjOTOgNTOdMzOcLDObJjOfKDOkLzOs
    #|PzO6YDPGjTPKyjPEETS1WzSXnDRvzjQ+5TQQ5CTsxiTciSTXMCTixCPtaTMDMDMWITMqMTM9SDNM
    #|XTNeZjNnYjNyUjOBSTOKPDOVODOZNzOeNzOfNzOgNTOjNDOfMDOeMjOhMDOlLDOnLzOrLTOuLzOt
    #|LjOwLzOuMjOtMzOrLzOqLTOnKzOpKjOnLDOoLTOsLTOsLjOtLzOuMzOsLzOuKzOqKzOrLDOpKjOp
    #|KDOuKjOrLDOuLDOvLTOwMTOxMzOxMjOzMzOtMDOrMTOrLzOrMDOsMzOqMzOsNzOuNjOuOTOyOjOx
    #|OzOzPTOvOzOvOzOwOzOwOjOwPjOwQDO0QjO1STO3SjO6SjO6TzO6TzO4TzO6UTO5UzO4VDO3VjO2
    #|WTO5YTO9YzPBZzPAazPCcDPDcjPBdTO9djPAeTO5fDO/fjO9hDO7hDPBjTO/kzPBkzO+lTO+mDO7
    #|mTO0mjO0mzOynTOynzOyojOxpDOypTOzpjO2pDO1oDOwnDOulzOvkjOojjOoiTOphTOsgjOtfjOv
    #|eTOudTOwdDOvbDOrZzOrZDOqXjOnXjOnWTOqWDOrVjOsVjOsWDOuWTOuWDOsVjOtVTOrUTOqTTOk
    #|SjOmSTOjSTOjSzOnTjOpUjOpUDOqUDOpUTOpTzOpTjOnUDOnTTOlTDOmTTOnTzOoUjOoVDOmVjOr
    #|WDOoVjOnUzOjVjOkVDOeVTOfVDOfVDOgUjOiVjOkVTOkVzOnWDOmUzOoVDOlVTOkVjOhVTOiUTOi
    #|UTOhUTOiVDOlVzOqWDOoWTOqVTOmUzOiUTOfTjOgTDOeTjOfTTOeTjOjTDOmTTOoUDOoVDOoTzOp
    #|TzOjTDOkSzOhSDOfRzOfRzOhSjOjRzOlRjOnSDOpRjOmSjOkRjOgSDOeQzOhQTOeQzOeQTOfQjOe
    #|QjOiRDOkSDOjSTOjRzOlRDOhQzOeQTObQDOaQjOZQTOaQTOcQzOeQTOfQjOhRDOgRTOaRDOaQjOZ
    #|QDOWQDOXPzOZQDOaPzOfQzOgSTOgRjOhRTOhQzOfRjOdQTOZQzObQzOaQTObRTOYQjOcQzOeRTOb
    #|RzOgSDOdSDOfSjOdSTOdSDOcSTObSzOcTjOiVjOnWjOoXjOqYjOtZjOsZzOyaDOwbTOwbzOvcjOw
    #|ejOwgTOuiDOtizOrjDOnijOniTOkhjOehTOYhTOZhDOVfjOXdzOXbjOVZzOVXTOWUzOYTTOZSDOc
    #|RDObQzOYQDOUQDOSPzORPjOQPTOQPzOVQDOWQjOZQDOYQDOYQDOYQDOYPzOYPjOVPjOUPDOVPjOU
    #|PjOWPjOVQjOXRjOYQzOXRzOXRjOXQzOWQzOUPDOSNDOUMDOcNTOoQDO3VDO8dTPJoDPJ0zPAEjSt
    #|TzSSjzRwvzRG3zQe6iTz6STY2yTJuSTHgCTMLiTVyyPfcyPsNiP3JzMHLjMdTDMxZjNAcjNPdDNh
    #|cDNwZjN+VzOHSzOQSTOVRzOWRTOYQzOYQzOZRDOYRDOdRTOiRTOiRzOkRTOnQzOjQjOgQTOiPzOh
    #|PTOgODOeOzOgPDOlOzOmPjOnPzOsPzOsPTOrPDOpPjOoPjOkPDOlOjOlPzOnPjOnQDOoQzOpRDOs
    #|RDOpQzOrQzOpQjOoQDOjQDOkQDOiQjOlQzOkQzOoRjOpSjOuSjOuSjOvRzOuSjOnSDOlRTOoSDOp
    #|STOqSzOnUDOrUjOvVDOxVjOvUzOuVTOuWTOpWDOnWzOrXjOrXTOsZDOuYzOzaTOzbTO3cjO2cjO1
    #|czOyeTOyejOufjOwfzOsgzOzhzOyijO1jzO2lTO3mjO4nDOynzOynzOtoTOuojOroTOoqDOqqzOz
    #|sDOysjO0tzOztzOxuTOwujOwujOpuDOotjOosjOnsTOnrjOqqzOrqDOtpjOwnjOsmjOukjOriTOp
    #|hDOnfTOmeDOjdDOmcTOoazOrazOuZzOxZTOsYjOrYDOmWjOnWDOkVjOkUjOfUDOfTjOhTTOjTjOl
    #|UjOmUTOkTjOiTzOgTzOhSjOgSDOfSTOgRzOjSDOnSjOnSjOtTDOoTDOoTDOmSTOnSDOjRzOiRjOk
    #|RzOiRzOfSTOlTDOiUDOjUDOoUzOmUzOjTjOjTjOhTDOfSDOhTDOhTjOgTjOhTjOkUTOkUDOnUTOk
    #|VDOkVDOiUDOgUDOfTDOdTTOeSDObSzOfTjOeUjOgUDOjUTOiTzOlTjOlSzOgSzOfTDOeSTOeSDOc
    #|SDOeSzOiSTOjSTOnTjOkRzOiRzOfRjOeRjOeRTObQzOYRTOdRzOcRjOhSDOfSDOkSjOkSjOiRjOh
    #|QzOeQTOcQDOcPzOYQTOcQDOdQzOgRDOfRTOgRDOhRDOfRjOdQzOfQTOYQTOZPzOZQjOZQTOdQjOg
    #|QDOiQzOiQjOiQTOiQzOhQTOdPzOdOzOaOjOaPzOcPzOdQDOeQTOlQDOiRDOgQzOhRDOgRDOgRjOf
    #|RDOeSDObSDOkTDOoTzOqWDOuWTOyXTO0YjOxYDOyYzOwajOvbTOxdjOvfjOsfjOrgDOlgDOhfzOi
    #|gDOdfjOcezObfDOZejOWcDOWbTOZYzOWWjOYTzOYRjObQzOcQDOdPTOcPTOYODOUNDOTNTOSNTOR
    #|NDORNTOTNjOTNjOXNjObNjOVNTOYNjOXNTOUMTOUMTOWMjOUMDOUMDOUMDOYNTOYNjOZNzOXOjOa
    #|OTOWODOVNjOTMDOSLzOXKTOUJTOdKTOpOTO1UjPAeDPGqjPB6zOyMzSWdjR0sDRK0zQZ3iT11CTa
    #|tiTNeyTRJyTdxSPraCP3KjMEEzMUHTMnNzM4UDNGXTNWYTNmWDNzTzOBQzOPOjOVNjOZMzOdNDOa
    #|MTOZMDOaLTOYLTOdLTOgLjOlLzOmLzOpMDOmLTOnLjOmLTOkKzOhKDOjKjOiKTOiLDOmKDOoKjOr
    #|KjOqKzOuKjOrKzOqLDOlKzOnKTOjJjOhKTOlKjOnKTOlLTOnMDOqMTOoLzOnLTOpLTOkLDOjLDOl
    #|KDOjLTOlLDOmMTOoNTOrNTOtODOuOTOtNzOoNjOoNTOkNjOkNzOkOzOkPTOqQDOmRDOoSTOsSjOr
    #|SzOoTDOnTTOnUDOnUDOoTjOpUDOpVjOtXTOsYzOvajOxbTOxcTOpczOqczOpdjOmdzOkejOgfDOg
    #|gjOigTOjijOikDOlkTOlljOnmDOlmDOjmjOimjOimjOhnDOhnjOhoDOlojOmozOlpDOmoDOlnTOm
    #|ljOikzOhizOhhzOhgTOhfjOkejOocjOpcDOsazOvZTOrXTOuWDOqUzOqTDOpSDOmSDOoQzOnQzOo
    #|QDOpPTOsPTOsOjOrNzOoNzOnMjOlLzOjKzOfLDOgLzOiMTOkMjOmMDOoMjOoLjOnLDOmLDOmLDOl
    #|KjOlKjOkKzOlLDOmLzOlMTOmMjOqNTOnNjOoNTOnMDOkMDOhMjOgMTOiLjOhMzOgNjOjNDOpNzOq
    #|OTOrPDOnOjOnNzOkNjOkNTOiNzOiNTOiNjOjOTOiOzOmPTOpPTOpPzOnPzOhOTOiOTOhODOiNzOc
    #|NDOeNzOhNzOkODOnPTOoOzOnNzOpODOjNDOiNDOhMjOfNjOgNjOjNTOhNjOkODOlOTOlNjOlNzOj
    #|NTOfMjOfMzOfLzOcLDOeLjOcMDOhMDOmMjOnMTOlNTOnMjOjMTOmMDOiMTOgLjOeLDOcKTOdLDOc
    #|LjOgLzOhMDOlMjOiMjOiMTOdLzOfLjOfLDOcKzObKTOhLDOdLjOiMTOmMTOnNTOmNjOmOTOmOTOk
    #|OzOiOzOkPjOlQjOmQzOqRzOpSjOtTjOvUzO0VDOwWzOyXjOyZjOybDOvcDOrcjOpdTOjdDOkczOh
    #|cDOidTOfcjOhcDObaTOZYDOXWDOTTDORPzORNTOVLzOZMDOZLTOcLDOeLzOeLTOZLjOZKTOZJzOT
    #|KDOTKDOUKDOWKjOYKzObKTOaKjOZKDObJjOXJzOWJDOXJzORJDORIzOTJzOXKTOYLTOZKzOdLjOd
    #|LTOeLDOcJzOdIDOhIDOkJjOtOjO6WTPCjTPDzTO5HTSjazR9rTRN1TQZ6STt3iTPtCTGaSTK/SPW
    #|jSPqOCP/DjMUDjMtJzNCQTNUVTNeWjNpVTN3RTN/OjOJMTOQLjOUJzOaLTOaLDOdMzOfMTOfLzOi
    #|LjOfLTOjJjOfJjOfJzOgJzOlKDOmKDOnKjOnLTOpKzOqKjOrLDOmKDOjJjOiJjOfJjOhJzOlKjOm
    #|KjOmLjOnLzOoLTOpKzOqKzOmMDOjLDOfLTOgLjOgKzOkMDOkMjOlNDOoMzOmNjOoOjOlOTOlOjOk
    #|OjOiOzOlPDOlPjOoQTOpRTOtRTOtSjOuSzOuSzOtTjOoTDOtSTOmSzOlUDOpVzOpXDOrXTOuZTOu
    #|ZzOtazOtcjOubzOrdTOteTOpgDOsgzOqhzOrjjOukjOwljOumjOxnzOuojOsojOopjOopzOlrDOm
    #|qzOmrTOlrjOosTOnsTOotjOusDOqrjOmpjOjnzOmnDOlljOlizOmhTOmhDOsfjOrezOsczOvbDOs
    #|ZzOrYDOqWjOoVjOkVDOjTzOiSjOkSzOnSTOmSDOnRjOrRjOoQTOlQDOmPjOnPTOiOzOiOTOfODOg
    #|PDOkOjOjPTOjQDOkPzOgPDOjOzOfOjOgOTOfPDOcOzOeOzOfPzOhQzOkQzOnRzOoRzOnRDOlQjOj
    #|QTOiQTOeRTOdQzOeQzOeRjOkSTOhSTOkSjOhSTOhSDOhRjOdRDObSDOaRzObRTObSTOcSzOfTTOh
    #|TzOhTjOgTDOlTDOeSzOfSzOfSTOZRjOZRzOcRjOXSTOaSDOeSTOeSDOeSTOfSDOdRzOcRjObRzOW
    #|QzOWQTOaQTOcQTOdRDOfSDOgSDOhQzOdQzOdRTObQzOZQjObPzOZQDOZPzOdQzOeQjOdRDOdRzOc
    #|QzOeQjObPjOcPzOZPjOXPjOXOjOZOjOaQDOdPTOdQzOgQjOgQjOgQDOfQTOaPzOYOjObPTOXPTOY
    #|PTOYQDOaQDObQzOaRDObRTOaRjObQzOWQzOVPzOUQjOXQDOWQTOYSDOeSzOeUDOkVDOmVzOlVjOl
    #|WTOkWjOmXTOjXDOjXTOkZDOmazOrbzOudzOygjOxhzOxijOpijOkiDOehDOagTOWezOUfzOVgDOY
    #|fzObfjOYcjOYaTOVXDOXUTOTRzOWQDOUOTOQNDORNjOTOjOXPjOYQDOYPjOZPTOZPTOZOjOWNjOW
    #|NjOVNTORMzOVNjOWNzOVNTOXOTOXOjOWPDOXOzOXOjOWOjOWOjOTOjOTOjOPOzOVOTOVOzOVOzOX
    #|OjObNjOeMTOgLjOnMTOwOzO7UDPFcjPLpjPB4zOyLTSbeDR2uDRK4jQY8STr8CTH2SSyqSSxWiS7
    #|9yPKjiPdRSPvIDMHJTMdOTM1VzNGaTNXazNoZTNwWzN8SjOHQDONOjOTOjOWPjObPTOdQjOcQDOe
    #|PzOfQTOfPjOfNzObNzOfNDOdNzOdODOiOTOkODOpOjOrOjOqNjOoOTOmNjOnNTOlNTOjMzOlNTOk
    #|ODOmOjOoOTOtOjOsOjOtODOqOTOmNjOmMjOkMjOiNzOlNTOkOTOmOjOpPjOvQTOwQTOxQTOuQTOv
    #|PTOsPzOpPjOoPjOoPjOpRTOrRzOwSDOsRzOuRTOvRzOsSTOrSjOpSjOrSzOpTTOqTDOvUTOwVTO0
    #|WzO0XjO2YDO2YzO2ZTO1ZzOyZzOxZzOtazOxcDOzdTO1ejO3gTO3iDO4ijO3jTO3kDOxlDOylTOx
    #|mTOvmzOvoDOypDOzqTOzrDO3sDO2tDO2uTOxtjOwtzOrtjOrtTOqszOrsDOnrDOpqDOspDOuojOv
    #|mzOulTOxjTOvgjOtgDOudjOucTOtajOuaTOwZTOuZDOxYjOtXTOtWDOuVjOqTTOqSjOlRzOjRjOj
    #|RjOlRDOnRTOmSDOrSTOnRzOpRjOsRTOrRTOmRTOlQjOlPzOmPjOjPzOmQDOqQDOpRjOqRDOoRTOp
    #|RTOnRTOlQjOiQzOhQzOhRTOhRDOkRzOlRzOsSTOvSTOtSTOuSjOwRzOuSDOwQzO0QjO5SjO+UzPG
    #|YTPXdjPdkTPcrzPMyDO25TOYATR2IzRaSDQ+bzQinDQAyCTd8yS7FyWSOiVtVyVObiU2fCUqgyUk
    #|hCUfhSUefyUheCUlayUtWyUzTyVFRiVTQCVrQSV8QiWKOiWbMiWtICW/BCXR5iThxST4nDQLajQc
    #|JDQx1jNAiDNVUDNsKjN+HjOWGzOiHjOsJDOzIDO0GzO5EjO7CzPBBTPD/DLH9zLG8TLG7TLI6TLL
    #|6DLN5TLQ4zLU4jLY3TLa3TLc3DLe2zLf2TLe1TLf0DLezTLeyzLfyDLjyDLpyDLtxjL0xzL1xTL6
    #|xzL9xTL+xTL/wkIBwkIHwkIKv0IQvEIXv0Iev0Ihw0ImxUIqwEIpxkIqw0Ikv0IjuUIgsUIfr0Ij
    #|qkIkp0IrqEIxo0I2mEI5jUI/gkJAdEJDaUJEXEJHTkJORUJSP0JZOUJfOEJfMUJjLkJmMEJiLUJg
    #|KkJgKEJbJ0JXJUJWJkJSKkJTMUJQNkJOPEJJQ0JESUI+T0I1U0IvWkInaEIdc0IWgEIPjEIHmkIC
    #|oDL7sjL4uzLqxDLlzDLb1TLW3TLO5TLH7DLD8jLB9jK+/DLAAjO+AjPABTO6CTO3CjO1CzOwCzOv
    #|DDOrBDOqCDOtDTOvDzOvDDOyDzOyDzOvEDOwDjOtDTOoDjOmDTOqCzOpEDOqDzOvETOuEjO0FjO1
    #|FjOzFTO0FjOvFDOuEjOuEzOuFDOsFTOuFTOuGTOxGzOxHjOzITOxIDOxHTOtHTOrGzOuHDOoHTOn
    #|GzOrHjOwHjOtHzO1ITO2IzOyITOvJTOsJTOrIjOsITOqIjOoITOnJDOoIDOqJTOtKDOwJzOvKDOq
    #|KDOqKTOmJzOkJDOjIzOiJjOiJDOlKDOlKTOpLDOpLjOnMTOmLzOqLTOmLDOiKjOeKzOhKDOhKDOj
    #|LDOjLzOmMTOkMDOmMDOlMDOkLzOiLDOiLjOhLzOfLzOgLjOhMjOgMTOmNTOlNTOmNDOiMzOhNDOe
    #|MjOfMjOcNDOZMzObMTOaNTOeNjOhNzOhOTOiODOeNjOhNjOgNTOeMzOeMjOcMzOeNTOfNjOhPDOh
    #|PTOjQDOjOzOgOzOeNzOcOTOYNjOYMjOYNzOXNjOZOTOdPTOhPzOfQDOhQTOgPjOfOjOdOzOcNzOd
    #|OzOYOzOaPjObPDOeQTOeQjOgQjOdQDObQTObPDOZPDOYOzOWOzOUOjOXPjObQDOcQDOcQzOiQjOg
    #|QjOfQjOgQDOaPzOZOjOZPTOYPjOWQDOYQDOZPzOfRjOhQzOdQjOaQTOaPzOZPzOVPTOUPTOXQTOX
    #|QTOZRDOaQTOiQjOdQjOgQzOaQjOcQTOZQDOWPzOVPjOVQDOVQDOYQTOYRTOaQzObRTOZRzOaRjOa
    #|RTOaQzOaQjOXPzOWPTOXQjObRTObQjOfRzOdSTOfRzOcRzObRjOcRjOXRTOYQzOSRTOSRTOWRDOY
    #|SDOeSzOdTTObSzOaSzOZSjOZSDOWRTOXQDOUQTOXRzOZSDOYSDOZSTOZSzOaTzOYTDOZTTOWSzOS
    #|SDOUSTOPRjOSSDOTSDOXSDOZSTOZTzOZTzOZTzOYSjOZRzOXRTOZSTOYSzOUSzOaTTOZTDObUDOc
    #|TzObTjOaUjOZTjOWSzOTSjOURjOPRjOTRzOUTTOVTjOYUjOdUzOaUjOcUTOaUTOYTzOWTjOWTTOT
    #|TzOWUTOZVjOcWzObXjOhZTOhZTOgZzOiZDOkZTOiazOhcDOjdjOlfTOnhzOrkTOrmDOtmDOpmDOi
    #|kzOakzOXjDOTjTOQjTOQjTORizORhzOQfzOSdzOYazOVXTOTWDORUDOSTjOPSjORSzOOTDONTTOO
    #|TTOPTjOSUDOUTzOUTzOSTjOQTTOQSTOKSjOMSDOMSjOLSzOOTzOSTDORSzOSTzORTTORRTOSPzOS
    #|PDOWQjOfUTOsbTO0lzO7zDO2DjSrVzSYnzR41zRP/zQjDSX8CCXf7iTPuyTMbSTSCSTepCPsWCP9
    #|ODMQPDMhVDM1azNHejNTezNfdTNsZDN4WjOATzOISjOPRjOSSzOVTTOWTjOWTDOWTTOWSjOVRzOW
    #|RTOWQjOXQzOcRjOcRTOeRzOfSjOjSTOiRTOgRTOcRTOeQDOeOzOcQDOfQTOfQTOjRTOjRTOkRzOl
    #|RzOjRjOmQzOiQTOdPDOdPjOeQTOfQjOhRDOiRTOnRzOrSDOoRjOqSDOpRzOoQzOjRTOkRDOgRTOi
    #|STOjSTOoTTOqTzOrUTOpUjOqUTOtVDOoUzOnUDOnUjOmVjOnVjOtXjOtXjOvZDOzZjOyZjO1aDO1
    #|ZzOxajOwZzOtbDOrbjOvdTOxejOzfjO1hDO4hzO2iTO3jTOxjjOwjzOwkTOvkzOvlTOumTOxoDOy
    #|oTO2ozO4qTO0qzO2rjOzrjOvrDOusDOtrzOotDOmuDOruzOqvDOqvTOswDOsvjOovjOmujOjtjOi
    #|sjOhrTOfpzOipjOkoTOpnzOnmjOqmDOmkzOkjDOihzOggjOdfjOadzObcjObbzOebzOcbjOfbjOk
    #|bTOgaTOgZTOfZDObYTOaXjOZXzObYDObYTOfXzOhYDOkYjOlZDOkYTOjYjOlYjOhYDOgYDOcXDOa
    #|XTOeYTOfYjOfZDOhZjOgZTOgZTOhZjOfZDOcYjOcYzOcYzOcYjOdZDOeZzOdZjOjaTOiaDOjZTOh
    #|ZjOfZTOcYzOYYjOWYTOVXzOYYDOZYjOeZDOfZTOkZDOeYzOdYzOdYDOaXjOZWzOdWzObWDOdWzOd
    #|XjOdYDOeYjOfYTOhYDOdWjOfWDOaVjOaVzOYVjOXVzOXWDOXWDOdWzObXDOdWzOcWjOfVzOdUDOc
    #|UDOdUDOZTjObTjOaTTOdTDOgTjOeUjOhTzOhUjOeUjOfTjObTTOXSzOWTDOVSjOYTDOUSjOZTjOb
    #|UDOgUjOcUDOeUTOcTjObTzOaSTOaSzOYRzObSzObUDOcUDOeTzOfUTOgUDOeUDOeTjOYTDOZSjOW
    #|SDOVSDOYTTOaTjOZTzOaUTOcTjOfTjOdTzObUDOcTTOZTzOZTzOeTTObVjOdWjOfXzOhZDOkaDOp
    #|ajOrazOqbzOqcDOncDOqdDOpdjOnfTOwijOwkDOvmDOynTOumTOplTOljzOgjjOajzOXizOVjTOU
    #|ijOWiTOXhzOYfjOYczOWaTOVXzOXVDOWTTOQTjOSSTOOTDORSTONTjOOSzOPTjOUTjOUSjOVRjOQ
    #|QzOMRDOKQzOJRDOJQzOJRzOLRzOPSTOPSjORSzOUSjOVSjORTDOSRjOKRjOPRDORPjOOPTOXPTOg
    #|RjOuVjO5dDPAnDPB2zO3HzSdazR6sDRP4jQfACXyAiXO9iS7zyS4jiTBMiTLxyPXcSPmOiP1KjMI
    #|PTMbVTMucDM/ezNUejNkcjN0ZjN/WzOHUjOMTjOSSzORSTOOSDORTDORSTOVSDOVSjOXTTObTTOe
    #|TDObSTOaSDOgRTObRDOaRTObRDOaQjObQjOfRjOeRjOgSzOhTDOkSzOhRzOgSDOeRjOcQzOeRDOb
    #|RDOaRTObSTOgSjOhSjOhTjOhTTOhTDOfSDOhSTOeRzOdSDOdRjOfRDOdTDOjUDOjUzOlVDOjVTOm
    #|VTOjVTOfVjOgVDOaVzOdUzOcWDOeXTOeXDOkYDOgZTOlZTOiaTOlZzOibTOhbDOibjOhcjOhczOj
    #|ejOmezOnhDOqiTOpjzOokDOklDOllTOjlTOfmTOenDOjoTOlpzOnrjOqtDOtuDOrujOuvjOtuzOq
    #|vTOmwDOkvjOiwDOhvzOixTOgwjOkxDOmwjOivzOjuzOgsjOdrzObqTOdpTObnDOemTOclTOhjzOj
    #|iTOjhjOmgTOkejOkczOebzOeajOcZTOaYzOZYTOZYDOfXjOfYDOhXDOdVzObWDOZVDOZTzOVUjOW
    #|UzOVTzOXUDOZUTObVTOdVDOgVjOeUjOdVDOdVTOZUzOVUzOZSjOYSzOWTTOaTzOaVjOcVTObWDOZ
    #|VzOdWjOXVDOaVDOYUTOVUjOYTjORUTOWVjOaVjOeWTOeWjOaWTOcWDOcWTOXVzOVVDOTVDOSTzOS
    #|UzOVVjOWVzOYVzOWWjOWWjOZWDOZVzOTVTOVUzOSUzOSUTOUUjOWVDOUWDOWWDOZWDOZWDOXVDOU
    #|UDOVTTOSTTOPTjOOTTONTDOOTjORUTOUUzOSUzOWUjOUTTOVTjORSzOOSzOOSjOSSTOSSzORTjOT
    #|TzOUUTOZUTOaUTOWSzOSTzORTTOPSjOPSzOOSjOMSjOMUDORUTOTUDOTTjOYTjOVSjOVSjOTSDOS
    #|SzOPSDOQSTOMSTORSzOSTjOUUTOVVTOXVzOXWTOXWzOYXDOZXTOaYDOYYTObZjOhaTOjbzOocTOq
    #|ezOugjOuizOrizOnkDOijjOdizOWijOTijOQjDOSjzOPjTOPijOSgjOLdTOIaTOKXTOIUTOLSzOL
    #|RDOKQjOJRTONSDORRjOQSjOPSDOMRjOLRjOJQDOHQTOEPTOCPDOFQDOHQjOJQzOMQzOKRTOLRTOI
    #|RDOHQDOLPjOEQDOFPjOIPjODOzOGPTOMPjOJ
  let atr_b64 =
    #|IHAD/ChOAAAVBcIU2gVSBVAFQAVDBcIU1AVUBQAA
  let dat_bytes = decode_b64_fixture(dat_b64)
  let atr_bytes = decode_b64_fixture(atr_b64)

  let header = @wfdb.parse_header(hea_119)
  let sig = @wfdb.decode_signals(header, dat_bytes, verify_checksum=true)
  assert_eq(sig.digital[0][0], 825)
  assert_eq(sig.digital[1][0], 930)

  // Verify cardiologist .atr annotations identify both clinical PVCs ('V') at samples 503 and 2488
  let anns = @wfdb.decode_annotations(atr_bytes)
  let all_beats = @wfdb.extract_beat_samples(anns, normal_only=false)
  let normal_beats = @wfdb.extract_beat_samples(anns, normal_only=true)
  assert_eq(all_beats.length(), 10)
  assert_eq(normal_beats.length(), 8)
  assert_eq(anns[2].sample, 503)
  assert_eq(anns[2].symbol, "V")
  assert_eq(anns[8].sample, 2488)
  assert_eq(anns[8].symbol, "V")

  // Pan-Tompkins must detect both normal sinus beats and wide PVC beats
  let cleaned = @dsp.clean_ecg(
    sig.physical[0],
    header.sampling_freq,
    powerline_hz=Some(60.0),
  )
  let detected = @dsp.detect_r_peaks_pan_tompkins(cleaned, header.sampling_freq)
  let metrics = @dsp.evaluate_r_peaks(
    detected,
    all_beats,
    header.sampling_freq,
    tolerance_ms=100.0,
  )
  assert_eq(metrics.true_positives, 10)
  assert_eq(metrics.false_positives, 0)
  assert_eq(metrics.false_negatives, 0)

  // Ectopic PVC coupling (~539 ms) and compensatory pause (~1317 ms) must be flagged by clean_rr_intervals
  let raw_rr = @dsp.r_peaks_to_rr_ms(detected, header.sampling_freq)
  let rr_cleaned = @dsp.clean_rr_intervals(raw_rr)
  assert_true(rr_cleaned.rejected_indices.length() >= 3)
  assert_true(rr_cleaned.artifact_ratio > 0.25)
}
