///|
/// Real clinical regression test using the first 10 seconds (3,600 samples @ 360 Hz)
/// of PhysioNet MIT-BIH Arrhythmia Database Record 100 (ODC-By 1.0).
/// Attribution: Moody GB, Mark RG. The impact of the MIT-BIH Arrhythmia Database.
/// IEEE Eng in Med and Biol 20(3):45-50 (2001);
/// Goldberger et al., Circulation 101(23):e215-e220 (2000).

///|
fn b64_val(ch : Int32) -> Int32 {
  if ch >= 65 && ch <= 90 {
    ch - 65
  } else if ch >= 97 && ch <= 122 {
    ch - 71
  } else if ch >= 48 && ch <= 57 {
    ch + 4
  } else if ch == 43 {
    62
  } else if ch == 47 {
    63
  } else {
    -1
  }
}

///|
fn decode_b64_fixture(src : String) -> Bytes {
  let vals : Array[Int32] = []
  for ch in src {
    let c = ch.to_int()
    if c == 61 {
      vals.push(-2)
    } else {
      let v = b64_val(c)
      if v >= 0 {
        vals.push(v)
      }
    }
  }
  let out : Array[Byte] = Array(capacity=vals.length() * 3 / 4)
  let mut i = 0
  while i + 3 < vals.length() {
    let a = vals[i]
    let b = vals[i + 1]
    let c = vals[i + 2]
    let d = vals[i + 3]
    out.push(((a << 2) | (b >> 4)).to_byte())
    if c >= 0 {
      out.push((((b & 0x0F) << 4) | (c >> 2)).to_byte())
      if d >= 0 {
        out.push((((c & 0x03) << 6) | d).to_byte())
      }
    }
    i += 4
  }
  Bytes::from_array(out)
}

///|
test "real PhysioNet MIT-BIH Record 100: WFDB Format 212, .atr annotations, Pan-Tompkins QRS, and SQI" {
  let hea_10s =
    #|100 2 360 3600
    #|100.dat 212 200 11 1024 995 -17352 0 MLII
    #|100.dat 212 200 11 1024 1011 1171 0 V5
    #|# 69 M 1085 1629 x1
    #|# Aldomet, Inderal
  let dat_b64 =
    #|4zPz4zPz4zPz4zPz4zPz4zPz4zPz4zPz6DPw5TPw4zPv4jPv4DPx4TPy4DPy3TPz3DP12zP23jP2
    #|4TP43TP43DP12jPx3DPw4TPv5TPy4TPw2jPw1zPu0TPt0zPuzzPtzjPqzDPoyTPjyTPlyTPryzPt
    #|zTPryzPoyTPlxjPnxjPnxjPpxjPpxzPnxTPkwzPkxzPmyTPnyTPkyDPjxzPiwzPixjPmxDPpyDPn
    #|xjPlxDPgwTPZwDPYvTPXuDPTszPNszPErzPGpTPRnzPmnzP5q0MKvkMY1EMo8kM+GERXS0RrfER0
    #|nERfqEQqmTTvaDTSIjTO3zPVtzPcqTPbqzPgtjPivjPivzPcvTPcuzPgvjPfvzPewTPfwjPbwDPb
    #|vTPbvDPevzPguzPhvTPdvjPZvTPbvjPbvzPdvjPdvjPZuzPauTPcvTPfvzPewzPewDPewDPavjPb
    #|vDPcvTPevDPduzPauTPYuTPZvDPbvjPevjPevjPbvDPZujPdvzPYvzPbvjPcvjPbvTPXvTPavDPc
    #|vjPbvDPYujPVuTPXujPWuzPYvjPbwDPXvTPYvjPWuzPXvjPbvTPbvTPYuzPVuzPTuTPUvDPYvDPY
    #|vTPVvjPTujPRujPPuzPQvTPQvTPQvTPPujPMuTPMuTPLuzPLuzPIvTPHujPFuDPFuDPEuDPGtzPE
    #|uDPBtjPBszPBtjPBuDPCuTPCuDO/tTO+tTO/tzPBtzPDuDPDuDPGtzPGtjPJuTPKvjPPvzPQvzPO
    #|vTPOvDPRwTPUxDPZxDPaxjPaxTPaxjPcxzPgyTPjzTPizjPgzjPgyzPhzTPjzzPk0jPgzzPizzPd
    #|zTPezTPg0DPgzjPizTPhzzPgzTPezjPhzjPhyzPizDPfzDPdyzPfyjPfyzPgzDPgyTPcyDPdxjPb
    #|yTPfyjPizDPiyDPeyDPbxzPZyTPayTPayzPbyjPaxzPWxjPZyDPayTPcxzPXyDPVxDPTxDPWwzPX
    #|xTPZxDPYwjPZwjPWwzPVxTPXxzPbxzPZxjPZxTPUwjPUxjPWxTPVxDPUwzPUwjPTvzPWwjPYxDPW
    #|xjPTwjPSvzPTvjPUwTPSxDPWwzPVwjPVwDPSvjPVvzPUwTPXwjPXwzPWwzPVwjPTxDPVwzPVxjPV
    #|xDPTxDPTwzPTwzPXxjPZyDPWxTPWwzPVwTPRwzPSxTPUxjPUyDPSyjPTyTPSyTPVyjPZzjPZzjPa
    #|zTPY0zPZ1DPc1zPe2DPc1zPd1TPZ0jPZ1DPe0zPd0zPd0zPc0jPb0TPb0DPd0TPd1DPd1jPa1zPX
    #|zzPYxzPXxzPXxDPVwjPVvjPTvjPVvzPWwTPYwDPVwTPTvzPPvDPPuzPOvDPTvDPSujPRuzPQuTPR
    #|vjPRvTPUvjPSwDPQuzPQuTPPvDPTvjPTvzPRvjPOujPKtzPIuDPGtDPEqzO+pzO4oTO5mjPDlTPX
    #|mzPwrUMDxEMN4EMX/UMmL0Q8YkRSkERjr0RhvERItUQVlzTfYjS6ITSm6jOiyjOmsjOxpjO7oTPC
    #|pTPFqzPHsjPFsjPFszPIsjPHtDPHtDPHtDPGsTPJszPJszPJszPKtTPHsTPFrjPGrjPJsDPLsTPL
    #|sjPJrzPFsTPGszPHtTPKsjPLsjPJrzPIrjPIrjPKsjPLsjPKsTPKrzPIrTPKsDPLrjPLrzPLrjPK
    #|rTPHrjPHsDPLsDPLsTPNsjPJrzPJrjPIsjPKsjPLszPJszPHrjPIrzPIsTPJsjPJtTPJsjPHsTPF
    #|rjPFsDPJsjPJsjPHszPGrzPBrTPBrTPDsDPGsTPCrzPArTPArDO9rDO+rjO/rTO7qzO6rDO3qTO2
    #|qjO5qjO4rDO2qjOypjOxpTOwpjOyqTOzpzOypjOwpTOuojOspDOvpTOupjOupTOwojOvoTOypDOz
    #|pjO3pzO5qDO7qTO5qDO+rjPFsTPJtjPKtzPMuDPLtzPLvDPPvzPTwTPWwDPVvjPVvjPXwDPZwjPb
    #|xDPbxDPZwDPZwDPZwTPbwzPewzPbxTPZwDPZvjPZwzPbwjPdxDPdxDPbwDPZvzPZwjPZwzPcwTPb
    #|wzPawTPZwTPZwjPaxTPbxjPbwzPawjPYwDPVwTPZxDPbwTPbwTPbwTPYvjPXwTPawDPawTPYvzPY
    #|vTPZvDPUvTPXvTPavjPYvzPUuzPSujPWuzPXvTPYvjPZvjPUuzPTuzPTuzPVwDPXvjPXvTPVvDPT
    #|uTPUvTPTvjPZvjPVvTPUuTPVuDPTuTPVujPWvDPWuzPTuzPSuzPUuzPWvjPXvjPYvTPXuzPUujPS
    #|ujPVvDPXvjPYuzPSuzPUuTPVujPXvDPYvjPXvDPUvDPUvDPTvjPXvTPYvjPYvTPWuzPSuzPVvDPY
    #|vjPYwTPXxTPWxDPVxTPUxzPXyTPYyzPZyzPXyzPXzTPXzjPc0DPe0zPa1TPa0DPYzzPb0DPfzzPj
    #|0TPjzzPezjPdyTPeyTPfyzPizjPg0zPd1DPa0jPayzPbyjPbyDPdxzPZwzPVwDPXvDPYvjPZvTPX
    #|vTPWuTPUtjPVuDPWuzPXujPYuTPWtzPUtTPUtDPUtjPYtzPXtzPVtDPTszPUtDPVtTPXuTPUtjPT
    #|sjPQrzPMrjPIqTPEozO7njO1mDO7kTPMjjPnl0MFr0MdzkM07kNLGERlUkR/ikSNsUR6wERAqjT3
    #|aDTOCjTKwDPQnDPQmzPOpzPNrTPPsTPPsjPPsTPNsjPMsTPMrzPKsTPPrzPPsjPOsTPLsTPKrjPK
    #|rzPLsDPMsDPMrTPKrzPIrDPIrTPKrzPNrzPLrDPIrDPGqTPJrDPLrjPNrjPMrzPMqzPIqjPIrDPL
    #|rTPMrjPNrjPMqzPJrDPKsDPJsTPLsDPLsDPKsTPIrTPHrzPIsjPNsDPKsDPIrTPGqzPGqzPKrTPK
    #|rTPHrjPEqzPEqzPErDPFrTPJsDPFsDPErjPCqzPCrjPBrzPCsTPCsDO9sDO7rzO5szO6sDO7sjO4
    #|sjO2sDO1rTOzrzO2rzO2rjOzrTOwrDOtrDOvqzOurTOyrTOvrjOuqTOrqjOsqTOurDOvrDOwrDOw
    #|rDOvqzOzqzO3rTO7sTO9sTO/sjPCtTPFuDPJvDPNvTPOvjPQvTPPvTPSvzPXwDPYwzPYwzPXwTPW
    #|wjPUwzPZxDPaxDPYxDPYwjPWwjPYwjPawTPdxDPYwzPXwTPWwDPYvzPYwjPcwzPawzPawDPXvzPX
    #|wzPZwjPbxTPawjPavzPWvjPWwDPXwDPXwDPYvzPVujPTujPWvDPWvTPWvjPVvTPTvDPTuDPSujPW
    #|ujPWuTPSuDPOuTPOtzPPuTPSujPVvDPSuTPQujPPtzPPtzPQujPVuTPTujPQtjPQtDPPtjPQuDPS
    #|tzPRuDPQtzPStDPOtjPTtzPVujPSujPQujPOtjPLtzPSuzPUuzPRvDPTuTPRtzPRuDPTuTPTuTPV
    #|uTPTtTPRszPSuTPTuDPTuTPTuDPTuDPStjPSuDPVuzPWuTPTuzPQuzPRuzPQvDPTwjPVwzPUwzPU
    #|wjPSwzPSxjPXxzPYyTPXyDPZyDPWyTPXyzPazTPbzzPYzDPZyzPYyTPayDPeyzPkyjPfyTPfyDPb
    #|yTPcyDPeyTPiyzPfzTPc0DPYzDPWyDPWwjPbwjPauzPYuDPVtDPUszPWtDPZtjPXtTPUszPTsjPS
    #|sTPUszPWszPWszPSsTPRrzPSsDPTtTPVtTPUsjPUsTPSrTPQrzPUsDPTsjPRrzPOqzPIpDPDoTO/
    #|mzO7mjO1lzOtlDOriDOzfzPFgjPcjTPznUMHs0MaykMw6UNKEkRjSkR6f0SDokRtrEQumjTrXzTI
    #|DTTHwzPNnDPNmDPMoTPSrjPUsjPPsjPNsDPMrjPOrzPRszPPsjPPsTPMrzPLrjPLrzPMsDPQsjPP
    #|sTPMrjPKrTPKrjPNsTPNrzPOrjPLrzPKrzPKrjPLsjPOszPPsjPLsTPKsDPMsDPNsDPPsTPOsTPM
    #|rzPKrzPMsDPNsTPOszPNtTPNszPJsTPKsjPLszPMtTPMszPJsTPKsTPMszPPtTPNtTPLszPLsTPK
    #|sjPLsjPMtzPKtTPLszPKsTPItDPHszPItTPHtDPGsjPCtDPDtTPEtTPEtTPCtTO/tDO8sjO8sjO/
    #|tzPAtjO5tTO4szO0sjOzsjO1tTO3tzO1szOztDOysjOxtTOztTO1tzO1tjO1szO0sTO3szO7szO9
    #|tjPBtzPCtjPDtTPGujPKvTPNwDPOwTPPwDPRvzPRwTPTxTPUxzPZxDPVxTPSxzPVxzPXyDPZyjPY
    #|yDPZxjPZxTPXxTPZxjPcyDPaxjPXxTPWwjPXxTPcxzPbyDPayTPXxTPVwzPVxDPVxTPaxTPWxzPY
    #|xDPVwzPUxDPTxTPVxDPVwzPSwTPTwjPTwTPWxTPWxDPVwjPSvjPRvDPSvjPUwDPVwDPSwTPRvzPO
    #|vTPPvjPQwTPUwDPSwDPSvjPRuzPQvDPRvTPUvjPSvTPQuzPNujPPuzPRvDPUvTPSvTPQvjPOvTPN
    #|vDPQvTPTwDPSvDPRvDPQujPPtzPRuDPSuzPRuzPQujPPujPRujPRvDPSvDPQuzPRuzPPtDPOuDPS
    #|uDPWuzPSuzPRujPPuTPOuzPPvjPSvjPSvTPRvTPOvDPOvjPQwDPTxjPSxjPRxDPQwzPPxzPQyDPT
    #|yTPTyDPSyTPSyjPTyzPXzjPW0jPUzzPX0DPUzTPUzTPWzzPa0TPczTPcyzPbzDPazTPayjPbyzPX
    #|yDPYzTPUzjPUzzPUyzPWyDPTxDPUwTPQvzPPvTPRuzPSvjPPvTPPuzPOuDPNujPSvDPTvTPSuzPP
    #|uDPNtzPLtTPNtjPPtzPMtzPOtDPMtTPKtTPQtzPPtjPOuDPOtjPOtDPLtzPNuDPPujPNuTPLtjPI
    #|szPDsTPAqjO6pzO0nzOymTO7jzPQkTPqoTP8uUMI1EMW9UMsJURGX0RYjURPpEQfnDTeazS0HTSu
    #|2DO5rDPAnDPDoDPEpjPFrjPFsDPHsjPEsjPCsDPDrzPDqzPFqzPKrzPKsTPHrzPDrzPCrTPErzPG
    #|szPJsjPHsTPHsTPDsTPGsTPGszPHsjPHsjPGsDPEqzPFrjPHsDPJsTPGsDPFrzPJqzPHrTPHrzPM
    #|rzPKrzPLrjPHrTPGrzPFrDPIrzPGrjPFrjPErDPCrTPDrzPFsTPEsTPIsTPGsDPDsTPGsTPHrzPD
    #|rzPCrDPBqTPDrTPFrzPGsTPFsjPErTPDrzO/rzPCsDPEsTPCsTO9rzO8rDO6rTO5sDO8sTO6sDO3
    #|rzO0qzOwqzOzqzO0rDOyqzOwpjOvpzOvpjOvqTOtpzOtojOspTOtpDOrqDOuqTOxqzOzqjOvpzOx
    #|pjOxpzO1qjO2rDO1rjO1qzO2rDO4rzO7tDPAtjPDtzPDtzPEtzPHuzPJvjPMwTPPwzPPwzPOwDPN
    #|wjPPwjPSwzPRwjPPwTPNwDPNwTPTwzPSwzPRxTPQwjPOwDPPwjPTwTPVxTPUxDPQwzPOxDPNxzPP
    #|yDPQxjPRxTPPwzPNvzPOwzPRxDPSxDPOwTPMvzPJvTPIvzPJwTPMwDPKvTPNvjPLvDPNvzPLvzPM
    #|wDPLwTPLvTPJvTPKuzPLvTPNvzPNvjPLwTPJvTPGvjPJvjPMvjPKvjPLvTPKvDPLvjPLwDPOwTPL
    #|vzPLvTPKuTPKuzPLvDPNvTPMwDPNvzPKujPKvjPHwTPLwTPMvjPLvjPKvTPLvTPMvjPOvjPLvjPL
    #|vDPKvDPLvDPNvzPPvzPNvzPJuzPJujPJvDPNvjPNwDPMwjPLwzPHwzPIyTPLyjPMzTPNzDPOyzPN
    #|zDPOzjPQ0TPS0TPR1DPT0TPR0TPQ1DPT0jPV0zPR0TPSzzPTzTPV0DPX0jPY0jPWzjPTzTPSzjPT
    #|0jPV1zPW2TPR1jPQ0jPNyjPPyjPRxzPSxzPRwjPPvjPKvDPMvDPOuzPQujPQujPNvDPMuTPLuzPN
    #|vDPPvDPPuzPMuTPNtjPMuTPNtjPQuzPQvDPMuDPMtDPOuDPQuzPRujPQujPNuTPKtDPHsjPGsTPC
    #|qzO+pTO3oTO2mjO6kzPMlDPlnTP8r0MHxUMT4EMlCEQ/P0Rad0RnoERasUQjnzTcaDSzGjSx1TO7
    #|qzPCnDPGnjPJpjPLsDPRsjPOsTPLsTPNsDPPsjPQtDPQszPOszPMsDPLrjPJrjPNsjPQsjPPrzPM
    #|rzPMrTPLrjPOsTPOsTPPsDPOrTPLrTPNrTPOsDPPsjPPsjPNrjPMrTPOrzPQsTPVsTPSsTPOrzPO
    #|rjPNrjPQsDPUsjPRsTPRrjPQqzPNrTPPrzPTrjPSrzPRrTPQqzPQqzPQrjPSsTPPsjPNsDPOrjPO
    #|rjPRsDPQsjPRrjPNrDPNrDPNrTPOrTPRrzPMrDPNrTPKqzPHrjPHsDPIrzPHsDPHsDPDrjPFsDPH
    #|sTPGsTPDrzPArjO9qzO8qzPBrjPBrjO+rDO7qjO6pzO5qDO3qTO5qjO3qjO2pjO1pzO1pzO2qTO5
    #|qTO4pzO8qDO8pjO+qjPBqjPGrTPJsDPLsDPMszPPtzPTvTPXvjPYvzPavjPYvjPbwjPdxTPgxzPh
    #|xjPfxjPgwjPexTPixzPjyDPixDPjxjPjxTPhxjPiyDPlyTPjyTPjxjPixjPjxzPkyjPmyjPlyjPk
    #|yTPjxjPfxzPhyTPjyTPixjPgxTPgwzPgxTPjxTPkxzPixjPfxDPewzPfwjPfxTPixDPiwzPfwjPe
    #|vzPcvzPfwTPhwjPgwTPfwTPdvzPcwDPfwjPiwDPewTPevjPbvjPdwDPdwjPgwjPfwjPevjPcvTPd
    #|vjPewDPgvzPgvzPevjPavTPfvjPgvzPhvzPgwDPhvzPfvjPbvzPdwTPiwzPhvzPfwTPevTPevjPf
    #|wjPiwDPgvjPevjPdvTPcvjPhvjPiwDPjwDPgvjPfvjPgvzPgwTPjwTPiwTPivjPgvjPgwDPiwTPi
    #|wzPiwzPhxTPgwTPgxDPiyTPmzTPizTPhzDPgyzPizTPn0TPo0jPp0zPn1DPl1DPk1TPm2DPr1zPr
    #|1zPs0zPr0TPu0DPw0jPx1TPu0DPu0DPszjPs0TPt1jPu2DPq1DPnzTPmyTPoxzPoxDPqwzPqwDPo
    #|vjPmvzPkwDPjvjPnvjPmvTPivDPjuzPkvDPkvTPowDPlvzPjvTPguzPiuzPluzPnvTPlvDPjuzPi
    #|uTPgvDPjvDPlvDPlvDPnuzPguTPdtzPZtjPWrzPSpzPKoDPGnTPImDPZlTP2m0MRrUMnyEM95UNU
    #|DURxPESNdESgokSfvUR3uEQvmzTxWTTaBDTbxTPhpzPeojPfqzPhtDPjuDPhuDPatjPYtDPZtDPd
    #|tTPdtjPctzPbtjPYszPZszPYtTPZtjPatjPZszPYsTPYszPaszPcsjPbszPZsTPWrjPWsDPdsTPa
    #|tDPbsTPbsTPZsDPYsDPZsTPcsjPasjPZsTParzPZsjPdszPdtTPbtTPatDPZsjPaszPbtjPetjPe
    #|tjPatTPYszPYtjPcsjPdtTPZtjPdtDPasjPasjPaszPctTPatTPWszPXsTPYsjPWszPZtTPXtDPV
    #|szPSsjPVtDPTtDPXtjPVtjPRtzPPsjPPtzPQtzPPuDPRtTPMtDPLsDPKsjPLtTPLtTPKtjPHszPE
    #|sjPFsjPFsjPFsjPDtTPCszPAsTO/tDPAtjPCtTPAtTPAsjO/rzPCtTPItjPIuDPItTPLszPLtDPO
    #|tjPTuDPYuzPZuzPavjPcvjPewTPiwjPlxTPpxzPnxzPmxTPoyDPryjPsyDPsyDPsyDPpxjPoxjPr
    #|yDPsyTPryDPpxzPoxjPqxjPryDPtyDPsxzPqxjPoxDPoxTPpxzPryDPrxzPtxzPrxTPoxzPpyDPr
    #|yTPqyDPnxjPpwjPmwzPpxzPtyjPsyjPqyTPpxzPpxzPryjPsyzPqyzPsyzPsyDPryzPtzzPt0TPt
    #|0TPqzjPpzjPqzzPr1TPr1DPpzzPpzTPl0jPn1zPl1jPn1DPm0jPi0DPh0DPfzzPfzjPeyjPdxzPe
    #|wTPdwDPewDPfwjPgvjPgvDPeuzPcuDPetzPhuDPhujPguTPgtTPdszPetTPhtjPitzPgtzPhtjPf
    #|tDPguDPiujPiuTPjuTPhujPftzPhujPlujPmvDPjuTPhujPgtTPgtzPdtTPasDPRqjPOoTPFmDPB
    #|mDPFkjPajjPvlEMMp0Mjw0M15ENMBURhNER2ZkSFk0SFqURkr0QpkzTxUDTV+zPXvTPcoDPdojPf
    #|rTPjtTPjtzPgszPfsDPetDPhsjPhtTPhszPesTPdrzPesjPhtDPhszPgszPfsTPcsDPdrzPesDPg
    #|sjPgsjPesTPcsDPcsjPeszPfsjPfszPdrjPcrDPbrzPerjPgsjPfsjPdsjPdsDPdsDPcsjPetTPg
    #|tDPesTPcsDPbsjPesDPgsjPcsTPcrjPbrTPbrzPfszPhszPetDPdsDPZsDPZsTPasjPdtDPdtTPa
    #|sTPasTPaszPbtDPatTPVszPUsjPVsDPTsDPVszPYtDPSsTPTsjPPsDPQsTPPszPUtDPPszPMsTPI
    #|rzPIsDPHsjPKtDPHtDPFszPDrzPDsTPBsDPDsjPCsDO+rzO/qzO+rDPBrzPCsDPBrzPCrzPArTPD
    #|sDPGsjPJtDPKszPLsTPLrzPNsjPPtjPTtjPVtjPVszPVtjPWuTPXuzPbvDPcvTPavDPauTPevTPh
    #|vzPkwjPjwzPfwzPgwDPgwTPiwjPjwzPkwzPivjPivzPeuzPhvzPjwTPmwTPkwzPiwjPjwjPixDPl
    #|wzPkwzPhwTPiwDPfvzPjwTPjwzPhwTPgvzPgvzPdvjPhwTPhwTPiwjPgvjPfvDPfvTPdvjPfuzPf
    #|uTPftzPetjPfuzPgvDPgvDPfuzPeuDPZtzPbuDPcuDPeuzPfuTPbtzPcujPbuDPeujPdvDPduzPd
    #|uTPctjPdujPhujPgujPeuzPcujPYuTPZuDPfuzPguTPgujPfuDPbtjPauTPcuTPeujPeuTPeuDPc
    #|sjPcszPeuDPcuDPctjPYtjPZsjPZtTPhtjPjujPfvDPcuzPbuDPcuDPeujPgujPgvTPeuDPctzPa
    #|tzPcuDPfuDPetzPbtTPZszPbszPbtzPbtjPbtTPatjPctTPatzPauTPcuTPauDPatzPZtjPZuDPb
    #|ujPdvDPZuzPcvDPcujPbuzPaujPduDPaujPauDPWtjPXuDPbuDPcuTPcuDPatTPVtTPUtjPXujPZ
    #|uTPauDPZtzPVtTPRtjPWtzPYuDPWuTPXuDPVuDPVujPXvDPYuzPauzPUuTPTuDPTuDPXtzPYuzPX
    #|uTPXujPWuDPWuTPZuDPZuzPZvTPYvjPTvjPTwjPXwzPaxDPZwzPaxTPYwzPbxzPcyTPfyzPezTPc
    #|zTPdzDPeyzPfzTPizTPhzDPfyDPexjPfyDPfyjPhzTPeyTPcxjPewDPfxDPgxTPgyjPcyzPayjPX
    #|xzPaxDPawjPewTPbwDPaujPZtjPTtzPVtzPYtzPXtjPXtjPXtjPUtDPWuDPWtTPWtTPVsDPTrDPR
    #|rzPSsDPXszPVtDPTsDPTrTPUrzPUsTPVsTPTsTPTrjPNqjPJqDPGpTPGnjPBnzO+mDPDjjPPjTPp
    #|lzP7rEMGw0MQ2kMf/EM1LERNYURkj0RtqURasUQrnjTucDS/LTSy8jOzxzO3qzO9nDPFkjPHlTPK
    #|nDPLozPKpjPJpjPHqTPLrDPOrjPMrjPMrTPLrDPKqzPLrDPPqjPMqjPNqDPIpjPMpjPOqjPOqjPN
    #|qjPNpzPMpzPMqDPNqzPTqjPQqjPPqzPLpzPJpzPOqjPPqTPSqTPQpzPNpzPOqTPOqjPPqzPRqjPQ
    #|qjPOqDPOrDPPqjPUqzPPqjPPqDPQqDPNqjPPqjPTrTPQqzPOqjPMpTPLpzPNpzPQqjPOqjPOqDPL
    #|qDPMqTPMqjPLrTPJrTPKqzPKqzPKrDPKrzPPrzPLrTPLrTPKqzPHqjPMrzPPrzPNrzPLrzPHqjPF
    #|rTPErjPFrTPHqjPApzO/ozO9pDO9pjO+pTO6pDO7ozO3nzO0nTO1oTO1njOznDOznTOwmTOwnDOx
    #|nzOynjOynzOwnDOvnDOunjO0oDO5pDO6pDO8ojO7ozO9qDPCqjPHqzPIrjPKrjPNsDPPsjPRtDPW
    #|uTPVujPUuTPUujPVvDPavjPcvzPcwzPbwDPZwTPZwzPaxDPewzPewzPbwjPbvjPbwjPcwTPewTPa
    #|wDPcvzPZvzPavzPewjPewjPdwTPavzPZvjPavzPbvzPbwTPcwDPbvjPavTPXvjPZwTPbwDPbwDPb
    #|vTPXvTPXvzPcvzPZwDPZwDPXvzPWujPTuzPWuzPYvTPYuzPXuTPWuTPTuTPWuzPYvTPYvTPXuzPW
    #|uTPYvDPZvTPbvjPXvTPWuzPUujPVujPXvDPYvTPVvjPWuDPTuTPUuzPVvTPYuzPWujPXuDPVtDPV
    #|tjPVuzPYuzPYujPWuTPUtzPWuDPZuzPYuzPaujPWuDPUuDPVujPYuTPbvDPZuzPYuTPYuTPXuTPZ
    #|vDPbvDPauzPZtzPYtjPYujPYvjPawDPYwTPaxTPYwzPZxTPcxDPgxzPcyTPczDPbyTPcyzPgzDPj
    #|zjPhzzPezTPeyzPhzDPjzDPmzjPlzDPkyDPlyDPkyTPkxzPnyDPmzTPizzPfzzPfzDPfxzPhxjPi
    #|xDPfwDPcvTPZuTPdujPeuTPduTPbtTPZszPatDPduDPbujPauDPXtzPVtjPVtjPZtzPcuDPatzPY
    #|tjPYszPVszPYtzPcuDPZtDPYszPXsTPWsTPYszPXtDPRsTPMqzPHozPEnDO/mTPAljPGkDPaizP1
    #|lkMKrkMezUMx60NFFURZR0RqeER3okRoskQ3pjTvdDTEJTS91zPHpjPOlzPPnTPRozPVqTPSrTPS
    #|rTPQrTPRsDPRsTPPrzPNqzPOqTPQrTPTrTPSrTPOrTPQqjPNrDPSrjPTrzPTrDPTrjPSrDPQsDPT
    #|sTPVszPVsDPTsDPRsDPQsDPTsTPXsDPWsDPTsDPSrjPRsTPTrjPVsDPUsTPSrzPRrjPSrTPVrzPV
    #|sDPVsTPTrzPRrTPRrzPSrTPVrjPTrzPTrzPRrjPPrzPQsDPTsTPWrzPSrzPSsDPPsTPUsjPTsTPR
    #|sjPPsTPOrDPOrTPQrzPQsDPPsDPOrTPKrDPKrjPLsTPMsDPIrzPFrTPFqTPBrTPCrTPDsDPCrzO/
    #|rDO+qjO6qzO8rjO9rjO6rzO6rTO2qzO3qzO5rDO9rjO5rjO3rDO2qjO4qzO9rDPBrzPBrTPDrjPH
    #|rjPHszPKtjPQuDPSujPUujPUujPYvTPcwDPdwzPcwTPbwTPawDPbwzPcwzPdxTPexjPfxTPdxTPe
    #|xzPfxzPhyjPgyDPgyDPfxTPfyDPgxzPjyTPixzPgxTPfwzPdxTPixzPkxzPhxjPgxDPdwjPdxTPe
    #|xDPgxjPhxzPfwzPdwjPcxDPexTPfwzPexDPbwzPbwDPcwDPdwjPexDPcwjPbwDPYvDPZvjPbwjPd
    #|wTPcvzPbvzPXuzPWvjPawDPbwDPavTPYvTPXuTPVvDPYwDPcwTPbvjPYvDPXvDPYujPXvjPavjPa
    #|vDPcujPXuTPYuzPZvTPcvTPbvDPbvDPYuzPYvTPcvTPcvzPbvzPbvTPYvDPZvDPdwDPdwTPbwDPa
    #|vTPZvTPXwDPbvzPgwTPewDPawDPauzPavTPcwDPewjPgwDPewDPbvDPZvjPcwDPdwjPewjPewjPZ
    #|xTPYyDPczTPezjPdzjPczTPczDPe0DPh1DPl0jPj0jPg1TPg1DPg0zPk0jPo0jPo0TPmzzPmzTPn
    #|0DPn0TPpzzPq0TPm0jPj1DPh2TPk1DPkzzPjzDPiyjPgxjPfxDPgwzPiwzPfwDPbvjPcujPbujPe
    #|vTPhvTPdvTPavDPZujPZujPcuzPdvTPcuzPcuTPatjPeujPcuzPdvTPcvTPbvTPYuTPZuTPYuzPT
    #|uTPNsTPFpjO+oDO8mzPDlzPZkzPznEMOsUMkzUM58kNTHURvVUSGiUSMr0RvuUQqnzTnXjTLBDTQ
    #|vzPVojPVnzPSrjPUtzPWuTPRtzPRtDPRszPStDPTtjPWtjPVtTPTszPQsTPOszPStDPSszPTtTPS
    #|sjPQrzPRrzPSsjPTszPSszPPsjPRrjPRsDPUsjPUszPTszPSsTPPsjPTsTPUtDPWtTPWtDPUszPQ
    #|sDPRszPTtDPWtTPYtDPTsTPTsTPTszPTtTPVtjPVtzPRszPQsTPQszPRszPUtjPTtTPRtjPPtTPP
    #|tTPStjPTuTPUtzPPtDPOtTPNtjPNtDPQtzPOtjPMtTPJsjPHtDPJtTPItDPGtjPEtTPDtDPBszPC
    #|szPBtjO/tTO9tTO6tDO7tDO8tDO9tDO6tTO4sjO2sTO3szO4szO7tTO8tTO6szO5szO7sjO/tjPD
    #|tzPEtzPHtTPHszPIujPLuzPSvzPRvzPQvjPPvzPTvzPVwTPZwTPcwTPcxDPaxDPcxzPfyjPkyzPh
    #|zDPfyTPgxzPhyzPjzTPlzjPiyjPfyDPexzPixzPjyDPjyjPjyjPgyjPexzPeyDPhyTPlyjPjyzPh
    #|yTPfxjPcxzPfxzPiyTPgyjPiyDPexTPdyDPfyjPhyjPfyTPdxzPcxDPdxTPfxjPgxTPfxDPbxjPZ
    #|wzPbxTPbxjPexTPdxjPewjPbwDPcwTPbwTPcxDPdwzPbwTPavjPbwDPewzPgwTPbwzPbwTPavzPY
    #|wjPZxTPfxDPdwzPcwjPavzPZwTPawTPgwzPdwzPfvzPbwDPcwDPcwjPhwzPewDPcwDPcwDPbwjPf
    #|wzPixjPgxzPfxjPcwzPcwjPfxDPixDPhwjPhwTPewTPdwjPfxTPhxDPixTPhwTPfwjPfxjPgyzPg
    #|0DPfzTPe0DPdzjPg0zPl0zPk1TPj1jPk2DPj2TPl2TPn3DPp3TPp3DPn1zPm1TPr1jPt1jPt1jPt
    #|1jPt1TPt0zPp1jPo3DPo3jPm2zPl0DPnzTPkzTPlyjPoyTPixzPixDPhxDPgwTPjwzPkxDPjxTPj
    #|xDPgwTPfwjPhwjPjxDPhxDPhwzPewTPfvzPgwDPhwDPgwDPevzPevDPfvTPfvzPjwTPewDPauzPT
    #|tjPOsTPKqzPIpzPDozPGmjPYljPxn0MItkMb0UMr7kNAFURXS0Rsg0R0pERdrUQdkzThWjTHDDTO
    #|yjPYqjPcpDParTPaszPbtzPZuTPbuTPduzPaujPZujPXuDPXuzPbvDPfvDPbvTPavTPWuTPWuzPY
    #|vDPavTPbvDPZujPWtzPWuDPatzPcujPauzPZtzPVuDPVujPZuTPbujPcuTPbujPYuDPXvTPavTPc
    #|vjPbvDPZujPZujPZuzPavTPbuzPZuTPZuTPXtjPYuTPaujPbuzPZtzPWtzPVtjPVtzPXuTPauzPa
    #|uzPXuzPUvDPVvTPXvzPWvTPUuzPSujPQujPNuTPQuTPTuDPSujPOuDPOtzPMuzPMuzPNvjPMujPH
    #|uzPFuTPEujPHvDPIvTPGujPDtzPBtDPAszPCuTPDuDPCuTPAtjO/szO9tjPAtjPEujPEuzPEtzPH
    #|tzPIuDPMuzPQvjPRvjPTvjPSvTPTwTPawjPcxzPbxjPcxjPZxDPcyDPeyTPgzDPezDPeyjPcyzPc
    #|zTPezjPhzzPhzzPgzTPcyzPdzDPfzTPg0DPezjPdzTPayTPayTPdyzPfyjPdyTPcyDPbxjPbyDPb
    #|yTPfyjPbyjPbyDPXxjPWyDPZxzPeyTPcxjPbyDPaxjPYyDPYxzPZyTPYyDPXxTPWwzPVxDPXxDPX
    #|wzPUwTPVwDPTwjPVwjPWxDPawjPXwjPVwDPUvzPTwjPWwDPYwjPXwjPVwTPUvzPTwTPVwzPXwTPZ
    #|wjPVwDPSvzPRvzPUwDPXwzPUwzPSxDPQwTPRxDPVwjPWwTPXwzPXwjPWwDPVwjPUxDPXxTPUxDPS
    #|wTPTvzPTvzPZwzPZwjPUxjPSwTPOvzPQwDPTxjPWyDPWzDPSzDPRyzPQzDPWzjPZ0jPZ1DPa1DPY
    #|0TPZ1DPc1zPc1zPa1jPa1jPc0jPb0DPf0jPf0zPd0TPbzjPYyzPZzDPbzzPc1TPZ1TPZzzPVyDPY
    #|yTPWyTPZxTPTwjPRvzPPvDPPvDPUvzPSwTPUwjPTwTPQvjPTvjPWvzPUvzPSvTPSuzPQujPPujPP
    #|ujPQuzPRujPQtzPNuDPNujPOuTPSuzPQuzPOujPLtzPGtDPCrzPDqzO9qDO5ojO9mDPKlDPgnjP2
    #|skMCzEMN6UMbEUQwSERHe0RPnEQzpzT9kDTFUjSvBjSyzTO8rTPDojPCozPFqTPFsTPItTPKtjPL
    #|tTPHtTPGsjPGsDPGtDPHszPGszPGszPHszPHtjPHtjPLuDPLtDPJtDPHszPItjPKtjPKtzPJtTPK
    #|szPHsjPEsjPIszPJszPHsTPHsjPFsDPGrzPH
  let atr_b64 =
    #|EnAD/ChOAAA7BCUFJAUcBR0FHAUmBesgZgUwBSQFHAUWBQAA
  let dat_bytes = decode_b64_fixture(dat_b64)
  let atr_bytes = decode_b64_fixture(atr_b64)

  // 1. Verify exact WFDB .hea + Format 212 .dat decode & 16-bit checksum validation
  let header = @wfdb.parse_header(hea_10s)
  assert_eq(header.find_channel("MLII"), Some(0))
  assert_eq(header.find_channel("V5"), Some(1))
  let sig = @wfdb.decode_signals(header, dat_bytes, verify_checksum=true)
  assert_eq(sig.digital[0][0], 995)
  assert_eq(sig.digital[1][0], 1011)
  assert_eq(sig.physical[0].length(), 3600)

  // 2. Verify exact MIT-BIH .atr cardiologist annotations (1 rhythm + 12 Normal + 1 APC at 2044)
  let anns = @wfdb.decode_annotations(atr_bytes)
  assert_eq(anns.length(), 14)
  assert_eq(anns[0].symbol, "+")
  assert_eq(anns[0].aux, "(N")
  assert_eq(anns[1].sample, 77)
  assert_eq(anns[1].symbol, "N")
  assert_eq(anns[8].sample, 2044)
  assert_eq(anns[8].symbol, "A")
  let gt_beats = @wfdb.extract_beat_samples(anns, normal_only=false)
  assert_eq(gt_beats.length(), 13)

  // 3. Run Pan-Tompkins R-peak detector on real human Lead MLII waveform
  let mlii = sig.physical[0]
  let cleaned = @dsp.clean_ecg(
    mlii,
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
  assert_eq(metrics.true_positives, 13)
  assert_eq(metrics.false_positives, 0)
  assert_eq(metrics.false_negatives, 0)
  assert_true(metrics.mean_abs_error_ms < 10.0)

  // 4. Verify SQI grades real clinical Lead MLII as Good and end-to-end analyze_wfdb_lead runs cleanly
  let sqi = @dsp.assess_ecg_sqi(cleaned, header.sampling_freq)
  assert_eq(sqi.grade, @dsp.Good)
  let rep = @moon_cardio.analyze_wfdb_lead(
    hea_10s,
    dat_bytes,
    "MLII",
    verify_checksum=true,
    powerline_hz=Some(60.0),
  )
  assert_true(
    rep.time_domain.mean_hr_bpm > 65.0 && rep.time_domain.mean_hr_bpm < 85.0,
  )
}
