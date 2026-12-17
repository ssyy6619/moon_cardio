var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB20uint__to__string__js = (x, radix) => {
  return (x >>> 0).toString(radix);
};
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPB5ArrayGdEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var $bytes_literal$0 = new Uint8Array();
function _M0TPB12MutArrayViewGdE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGRPC16string10StringViewE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC15float17FloatingDecimal32(param0, param1) {
  this.mantissa = param0;
  this.exponent = param1;
}
function $i32_reinterpret_f32(a) {
  $reinterpret_view.setFloat32(0, a, true);
  return $reinterpret_view.getInt32(0, true);
}
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData.prototype.$tag = 11;
function _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter.prototype.$tag = 10;
function _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader.prototype.$tag = 9;
function _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eUnsupportedFormat(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eUnsupportedFormat.prototype.$tag = 8;
function _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData.prototype.$tag = 7;
function _M0DTPC15error5Error61ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eChecksumMismatch(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC15error5Error61ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eChecksumMismatch.prototype.$tag = 6;
function _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidAnnotation(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidAnnotation.prototype.$tag = 5;
function _M0DTPC15error5Error44ssyy6619_2fmoon__cardio_2eCardioError_2eWfdb(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error44ssyy6619_2fmoon__cardio_2eCardioError_2eWfdb.prototype.$tag = 4;
function _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eDsp(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eDsp.prototype.$tag = 3;
function _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv.prototype.$tag = 2;
function _M0DTPC15error5Error54ssyy6619_2fmoon__cardio_2eCardioError_2eInvalidChannel(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54ssyy6619_2fmoon__cardio_2eCardioError_2eInvalidChannel.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGlRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0DTPC16result6ResultGlRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TPB5ArrayGRPC15debug4ReprE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC15debug4Repr7UnitLit() {}
_M0DTPC15debug4Repr7UnitLit.prototype.$tag = 0;
function _M0DTPC15debug4Repr7Integer(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7Integer.prototype.$tag = 1;
function _M0DTPC15debug4Repr9DoubleLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr9DoubleLit.prototype.$tag = 2;
function _M0DTPC15debug4Repr8FloatLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr8FloatLit.prototype.$tag = 3;
function _M0DTPC15debug4Repr7BoolLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7BoolLit.prototype.$tag = 4;
function _M0DTPC15debug4Repr7CharLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7CharLit.prototype.$tag = 5;
function _M0DTPC15debug4Repr9StringLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr9StringLit.prototype.$tag = 6;
function _M0DTPC15debug4Repr5Tuple(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr5Tuple.prototype.$tag = 7;
function _M0DTPC15debug4Repr5Array(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr5Array.prototype.$tag = 8;
function _M0DTPC15debug4Repr6Record(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr6Record.prototype.$tag = 9;
function _M0DTPC15debug4Repr4Enum(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr4Enum.prototype.$tag = 10;
function _M0DTPC15debug4Repr3Map(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr3Map.prototype.$tag = 11;
function _M0DTPC15debug4Repr11RecordField(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr11RecordField.prototype.$tag = 12;
function _M0DTPC15debug4Repr14EnumLabeledArg(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr14EnumLabeledArg.prototype.$tag = 13;
function _M0DTPC15debug4Repr6Opaque(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr6Opaque.prototype.$tag = 14;
function _M0DTPC15debug4Repr7Literal(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7Literal.prototype.$tag = 15;
function _M0DTPC15debug4Repr8MapEntry(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr8MapEntry.prototype.$tag = 16;
function _M0DTPC15debug4Repr7Omitted() {}
_M0DTPC15debug4Repr7Omitted.prototype.$tag = 17;
var _M0DTPC15debug4Repr7Omitted__ = new _M0DTPC15debug4Repr7Omitted();
function _M0TPC15debug13ContentParens(param0, param1) {
  this.size = param0;
  this.lines = param1;
}
function _M0TPC15debug7Content(param0, param1, param2) {
  this.size = param0;
  this.lines = param1;
  this.needs_parens = param2;
}
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC15debug13ContentParensE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUOsRPC15debug4ReprEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexERP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp7Complex(param0, param1) {
  this.re = param0;
  this.im = param1;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp9PsdResult(param0, param1) {
  this.freqs_hz = param0;
  this.psd = param1;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp6EcgSqi(param0, param1, param2, param3, param4) {
  this.kurtosis = param0;
  this.qrs_power_ratio = param1;
  this.baseline_power_ratio = param2;
  this.flatline_ratio = param3;
  this.grade = param4;
}
function _M0TP38ssyy661912moon__cardio3dsp9CleanedRr(param0, param1, param2) {
  this.nn_ms = param0;
  this.rejected_indices = param1;
  this.artifact_ratio = param2;
}
function _M0TPB8MutLocalGdE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11EdrEstimateRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11EdrEstimateRP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11EdrEstimateRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11EdrEstimateRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp11EdrEstimate(param0, param1, param2, param3) {
  this.resp_rate_bpm = param0;
  this.resp_freq_hz = param1;
  this.spectral_purity = param2;
  this.method_name = param3;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11BurgArModelRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11BurgArModelRP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11BurgArModelRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11BurgArModelRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp11BurgArModel(param0, param1, param2, param3) {
  this.order = param0;
  this.coeffs = param1;
  this.reflection_coeffs = param2;
  this.noise_variance = param3;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp13UniformSeries(param0, param1, param2) {
  this.sampling_freq = param0;
  this.times_sec = param1;
  this.values = param2;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp6Biquad(param0, param1, param2, param3, param4) {
  this.b0 = param0;
  this.b1 = param1;
  this.b2 = param2;
  this.a1 = param3;
  this.a2 = param4;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadERP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3dsp15DetectorMetrics(param0, param1, param2, param3, param4, param5, param6) {
  this.true_positives = param0;
  this.false_positives = param1;
  this.false_negatives = param2;
  this.sensitivity = param3;
  this.ppv = param4;
  this.f1 = param5;
  this.mean_abs_error_ms = param6;
}
function _M0TP38ssyy661912moon__cardio3dsp13BeatFiducials(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.p_onset = param0;
  this.p_peak = param1;
  this.q_onset = param2;
  this.q_peak = param3;
  this.r_peak = param4;
  this.s_peak = param5;
  this.s_offset = param6;
  this.t_peak = param7;
  this.t_offset = param8;
  this.pr_ms = param9;
  this.qrs_ms = param10;
  this.qt_ms = param11;
  this.r_amplitude_mv = param12;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp17MorphologySummaryRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp17MorphologySummaryRP38ssyy661912moon__cardio3dsp8DspErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp17MorphologySummaryRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp17MorphologySummaryRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38ssyy661912moon__cardio3dsp13BeatFiducialsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38ssyy661912moon__cardio3dsp17MorphologySummary(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.beat_count = param0;
  this.median_pr_ms = param1;
  this.median_qrs_ms = param2;
  this.median_qt_ms = param3;
  this.qtc_bazett_ms = param4;
  this.qtc_fridericia_ms = param5;
  this.median_r_amplitude_mv = param6;
  this.template_pre_ms = param7;
  this.template_post_ms = param8;
  this.average_beat = param9;
  this.beats = param10;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv17TimeDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv17TimeDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv17TimeDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv17TimeDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3hrv17TimeDomainMetrics(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this.count = param0;
  this.mean_nn_ms = param1;
  this.sdnn_ms = param2;
  this.rmssd_ms = param3;
  this.sdsd_ms = param4;
  this.nn50 = param5;
  this.pnn50 = param6;
  this.nn20 = param7;
  this.pnn20 = param8;
  this.cvnn = param9;
  this.cvsd = param10;
  this.median_nn_ms = param11;
  this.mad_nn_ms = param12;
  this.iqr_nn_ms = param13;
  this.mean_hr_bpm = param14;
  this.std_hr_bpm = param15;
  this.min_hr_bpm = param16;
  this.max_hr_bpm = param17;
  this.hti = param18;
  this.tinn_ms = param19;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv13StressMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv13StressMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv13StressMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv13StressMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3hrv13StressMetrics(param0, param1, param2, param3, param4) {
  this.mo_sec = param0;
  this.amo_percent = param1;
  this.mxdmn_sec = param2;
  this.stress_index = param3;
  this.stress_index_sqrt = param4;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv16NonlinearMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv16NonlinearMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv16NonlinearMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv16NonlinearMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio3hrv16NonlinearMetrics(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.sd1_ms = param0;
  this.sd2_ms = param1;
  this.sd1_sd2_ratio = param2;
  this.ellipse_area_ms2 = param3;
  this.csi = param4;
  this.cvi = param5;
  this.sample_entropy = param6;
  this.approx_entropy = param7;
  this.dfa_alpha1 = param8;
  this.dfa_alpha2 = param9;
}
function _M0TP38ssyy661912moon__cardio3hrv22FrequencyDomainMetrics(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this.method_name = param0;
  this.vlf_ms2 = param1;
  this.lf_ms2 = param2;
  this.hf_ms2 = param3;
  this.total_power_ms2 = param4;
  this.lf_hf_ratio = param5;
  this.lf_norm = param6;
  this.hf_norm = param7;
  this.vlf_peak_hz = param8;
  this.lf_peak_hz = param9;
  this.hf_peak_hz = param10;
  this.psd = param11;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio5synth12EcgSimConfig(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.sampling_freq = param0;
  this.duration_sec = param1;
  this.mean_hr_bpm = param2;
  this.lf_amp_ms = param3;
  this.lf_freq_hz = param4;
  this.hf_amp_ms = param5;
  this.hf_freq_hz = param6;
  this.baseline_wander_mv = param7;
  this.baseline_freq_hz = param8;
  this.powerline_mv = param9;
  this.powerline_freq_hz = param10;
  this.noise_std_mv = param11;
  this.seed = param12;
}
function _M0TP38ssyy661912moon__cardio5synth3Rng(param0) {
  this.state = param0;
}
function _M0TP38ssyy661912moon__cardio5synth12SyntheticEcg(param0, param1, param2, param3) {
  this.sampling_freq = param0;
  this.samples = param1;
  this.true_r_peaks = param2;
  this.true_rr_ms = param3;
}
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGyE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio4wfdb10SignalData(param0, param1, param2) {
  this.header = param0;
  this.digital = param1;
  this.physical = param2;
}
function _M0TP38ssyy661912moon__cardio4wfdb10SignalSpec(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this.file_name = param0;
  this.format = param1;
  this.samples_per_frame = param2;
  this.skew = param3;
  this.byte_offset = param4;
  this.gain = param5;
  this.baseline = param6;
  this.units = param7;
  this.adc_res = param8;
  this.adc_zero = param9;
  this.init_value = param10;
  this.checksum = param11;
  this.block_size = param12;
  this.description = param13;
}
function _M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38ssyy661912moon__cardio4wfdb10SignalSpecE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38ssyy661912moon__cardio4wfdb12RecordHeader(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.record_name = param0;
  this.num_segments = param1;
  this.num_signals = param2;
  this.sampling_freq = param3;
  this.counter_freq = param4;
  this.base_counter = param5;
  this.num_samples = param6;
  this.base_time = param7;
  this.base_date = param8;
  this.signals = param9;
  this.comments = param10;
}
function _M0DTPC16result6ResultGiRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUiiiiERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiiiiERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiiiiERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiiiiERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUdOisERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdOisERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUdOisERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdOisERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok.prototype.$tag = 1;
function _M0TP38ssyy661912moon__cardio4wfdb10Annotation(param0, param1, param2, param3, param4, param5, param6) {
  this.sample = param0;
  this.code = param1;
  this.symbol = param2;
  this.subtyp = param3;
  this.chan = param4;
  this.num = param5;
  this.aux = param6;
}
function _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE2Ok.prototype.$tag = 1;
function _M0TP28ssyy661912moon__cardio12CardioReport(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
  this.record_name = param0;
  this.sampling_freq = param1;
  this.duration_sec = param2;
  this.r_peaks = param3;
  this.raw_rr_ms = param4;
  this.cleaned_rr = param5;
  this.time_domain = param6;
  this.stress = param7;
  this.freq_welch = param8;
  this.freq_lomb = param9;
  this.freq_ar = param10;
  this.nonlinear = param11;
  this.sqi = param12;
  this.edr = param13;
  this.morphology = param14;
}
function _M0TP38ssyy661912moon__cardio3web12MitBihPreset(param0, param1, param2, param3, param4) {
  this.label = param0;
  this.hea = param1;
  this.dat_b64 = param2;
  this.atr_b64 = param3;
  this.powerline_hz = param4;
}
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS447GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS448GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS455GcE = 0;
var _M0MPB4Iter4nextN6constrS456GcE = 0;
var _M0MPB4Iter4IterN6constrS475GRPC16string10StringViewE = 0;
var _M0MPB4Iter4IterN6constrS481GcE = 0;
var _M0FPC15float25f2s__pow5__inv__split__hi = [2305843009213693952n, 1844674407370955161n, 1475739525896764129n, 1180591620717411303n, 1888946593147858085n, 1511157274518286468n, 1208925819614629174n, 1934281311383406679n, 1547425049106725343n, 1237940039285380274n, 1980704062856608439n, 1584563250285286751n, 1267650600228229401n, 2028240960365167042n, 1622592768292133633n, 1298074214633706907n, 2076918743413931051n, 1661534994731144841n, 1329227995784915872n, 2126764793255865396n, 1701411834604692317n, 1361129467683753853n, 2177807148294006166n, 1742245718635204932n, 1393796574908163946n, 2230074519853062314n, 1784059615882449851n, 1427247692705959881n, 2283596308329535809n, 1826877046663628647n, 1461501637330902918n];
var _M0FPC15float20f2s__pow5__split__hi = [1152921504606846976n, 1441151880758558720n, 1801439850948198400n, 2251799813685248000n, 1407374883553280000n, 1759218604441600000n, 2199023255552000000n, 1374389534720000000n, 1717986918400000000n, 2147483648000000000n, 1342177280000000000n, 1677721600000000000n, 2097152000000000000n, 1310720000000000000n, 1638400000000000000n, 2048000000000000000n, 1280000000000000000n, 1600000000000000000n, 2000000000000000000n, 1250000000000000000n, 1562500000000000000n, 1953125000000000000n, 1220703125000000000n, 1525878906250000000n, 1907348632812500000n, 1192092895507812500n, 1490116119384765625n, 1862645149230957031n, 1164153218269348144n, 1455191522836685180n, 1818989403545856475n, 2273736754432320594n, 1421085471520200371n, 1776356839400250464n, 2220446049250313080n, 1387778780781445675n, 1734723475976807094n, 2168404344971008868n, 1355252715606880542n, 1694065894508600678n, 2117582368135750847n, 1323488980084844279n, 1654361225106055349n, 2067951531382569187n, 1292469707114105741n, 1615587133892632177n, 2019483917365790221n, 1262177448353618888n];
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv14base__err__str = "invalid base";
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1479 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1480 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1481 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1482 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1483 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1484 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1485 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1486 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1487 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1488 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1489 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1490 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1491 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1492 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1493 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1494 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1495 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1496 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1497 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1498 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1499 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1500 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1501 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1502 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1503 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1504 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1505 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1506 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1507 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1508 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1509 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1510 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1511 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1512 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1513 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1514 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1515 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1516 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1517 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1518 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1519 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1520 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1521 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1522 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1523 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1524 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1525 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1526 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1527 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1528 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1529 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1530 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1531 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1532 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1533 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1534 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1535 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1536 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1537 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1538 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1539 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1479, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1480, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1481, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1482, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1483, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1484, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1485, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1486, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1487, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1488, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1489, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1490, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1491, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1492, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1493, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1494, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1495, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1496, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1497, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1498, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1499, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1500, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1501, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1502, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1503, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1504, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1505, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1506, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1507, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1508, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1509, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1510, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1511, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1512, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1513, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1514, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1515, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1516, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1517, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1518, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1519, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1520, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1521, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1522, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1523, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1524, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1525, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1526, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1527, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1528, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1529, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1530, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1531, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1532, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1533, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1534, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1535, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1536, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1537, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1538, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1539];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS1737 = 0n;
var _M0FP38ssyy661912moon__cardio3dsp16biquad__step__ziN5tupleS2875 = { _0: 0, _1: 0 };
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN3heaS4771 = "100 2 360 3600\n100.dat 212 200 11 1024 995 -17352 0 MLII\n100.dat 212 200 11 1024 1011 1171 0 V5\n# 69 M 1085 1629 x1\n# Aldomet, Inderal";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8dat__b64S4772 = "4zPz4zPz4zPz4zPz4zPz4zPz4zPz4zPz6DPw5TPw4zPv4jPv4DPx4TPy4DPy3TPz3DP12zP23jP2\n4TP43TP43DP12jPx3DPw4TPv5TPy4TPw2jPw1zPu0TPt0zPuzzPtzjPqzDPoyTPjyTPlyTPryzPt\nzTPryzPoyTPlxjPnxjPnxjPpxjPpxzPnxTPkwzPkxzPmyTPnyTPkyDPjxzPiwzPixjPmxDPpyDPn\nxjPlxDPgwTPZwDPYvTPXuDPTszPNszPErzPGpTPRnzPmnzP5q0MKvkMY1EMo8kM+GERXS0RrfER0\nnERfqEQqmTTvaDTSIjTO3zPVtzPcqTPbqzPgtjPivjPivzPcvTPcuzPgvjPfvzPewTPfwjPbwDPb\nvTPbvDPevzPguzPhvTPdvjPZvTPbvjPbvzPdvjPdvjPZuzPauTPcvTPfvzPewzPewDPewDPavjPb\nvDPcvTPevDPduzPauTPYuTPZvDPbvjPevjPevjPbvDPZujPdvzPYvzPbvjPcvjPbvTPXvTPavDPc\nvjPbvDPYujPVuTPXujPWuzPYvjPbwDPXvTPYvjPWuzPXvjPbvTPbvTPYuzPVuzPTuTPUvDPYvDPY\nvTPVvjPTujPRujPPuzPQvTPQvTPQvTPPujPMuTPMuTPLuzPLuzPIvTPHujPFuDPFuDPEuDPGtzPE\nuDPBtjPBszPBtjPBuDPCuTPCuDO/tTO+tTO/tzPBtzPDuDPDuDPGtzPGtjPJuTPKvjPPvzPQvzPO\nvTPOvDPRwTPUxDPZxDPaxjPaxTPaxjPcxzPgyTPjzTPizjPgzjPgyzPhzTPjzzPk0jPgzzPizzPd\nzTPezTPg0DPgzjPizTPhzzPgzTPezjPhzjPhyzPizDPfzDPdyzPfyjPfyzPgzDPgyTPcyDPdxjPb\nyTPfyjPizDPiyDPeyDPbxzPZyTPayTPayzPbyjPaxzPWxjPZyDPayTPcxzPXyDPVxDPTxDPWwzPX\nxTPZxDPYwjPZwjPWwzPVxTPXxzPbxzPZxjPZxTPUwjPUxjPWxTPVxDPUwzPUwjPTvzPWwjPYxDPW\nxjPTwjPSvzPTvjPUwTPSxDPWwzPVwjPVwDPSvjPVvzPUwTPXwjPXwzPWwzPVwjPTxDPVwzPVxjPV\nxDPTxDPTwzPTwzPXxjPZyDPWxTPWwzPVwTPRwzPSxTPUxjPUyDPSyjPTyTPSyTPVyjPZzjPZzjPa\nzTPY0zPZ1DPc1zPe2DPc1zPd1TPZ0jPZ1DPe0zPd0zPd0zPc0jPb0TPb0DPd0TPd1DPd1jPa1zPX\nzzPYxzPXxzPXxDPVwjPVvjPTvjPVvzPWwTPYwDPVwTPTvzPPvDPPuzPOvDPTvDPSujPRuzPQuTPR\nvjPRvTPUvjPSwDPQuzPQuTPPvDPTvjPTvzPRvjPOujPKtzPIuDPGtDPEqzO+pzO4oTO5mjPDlTPX\nmzPwrUMDxEMN4EMX/UMmL0Q8YkRSkERjr0RhvERItUQVlzTfYjS6ITSm6jOiyjOmsjOxpjO7oTPC\npTPFqzPHsjPFsjPFszPIsjPHtDPHtDPHtDPGsTPJszPJszPJszPKtTPHsTPFrjPGrjPJsDPLsTPL\nsjPJrzPFsTPGszPHtTPKsjPLsjPJrzPIrjPIrjPKsjPLsjPKsTPKrzPIrTPKsDPLrjPLrzPLrjPK\nrTPHrjPHsDPLsDPLsTPNsjPJrzPJrjPIsjPKsjPLszPJszPHrjPIrzPIsTPJsjPJtTPJsjPHsTPF\nrjPFsDPJsjPJsjPHszPGrzPBrTPBrTPDsDPGsTPCrzPArTPArDO9rDO+rjO/rTO7qzO6rDO3qTO2\nqjO5qjO4rDO2qjOypjOxpTOwpjOyqTOzpzOypjOwpTOuojOspDOvpTOupjOupTOwojOvoTOypDOz\npjO3pzO5qDO7qTO5qDO+rjPFsTPJtjPKtzPMuDPLtzPLvDPPvzPTwTPWwDPVvjPVvjPXwDPZwjPb\nxDPbxDPZwDPZwDPZwTPbwzPewzPbxTPZwDPZvjPZwzPbwjPdxDPdxDPbwDPZvzPZwjPZwzPcwTPb\nwzPawTPZwTPZwjPaxTPbxjPbwzPawjPYwDPVwTPZxDPbwTPbwTPbwTPYvjPXwTPawDPawTPYvzPY\nvTPZvDPUvTPXvTPavjPYvzPUuzPSujPWuzPXvTPYvjPZvjPUuzPTuzPTuzPVwDPXvjPXvTPVvDPT\nuTPUvTPTvjPZvjPVvTPUuTPVuDPTuTPVujPWvDPWuzPTuzPSuzPUuzPWvjPXvjPYvTPXuzPUujPS\nujPVvDPXvjPYuzPSuzPUuTPVujPXvDPYvjPXvDPUvDPUvDPTvjPXvTPYvjPYvTPWuzPSuzPVvDPY\nvjPYwTPXxTPWxDPVxTPUxzPXyTPYyzPZyzPXyzPXzTPXzjPc0DPe0zPa1TPa0DPYzzPb0DPfzzPj\n0TPjzzPezjPdyTPeyTPfyzPizjPg0zPd1DPa0jPayzPbyjPbyDPdxzPZwzPVwDPXvDPYvjPZvTPX\nvTPWuTPUtjPVuDPWuzPXujPYuTPWtzPUtTPUtDPUtjPYtzPXtzPVtDPTszPUtDPVtTPXuTPUtjPT\nsjPQrzPMrjPIqTPEozO7njO1mDO7kTPMjjPnl0MFr0MdzkM07kNLGERlUkR/ikSNsUR6wERAqjT3\naDTOCjTKwDPQnDPQmzPOpzPNrTPPsTPPsjPPsTPNsjPMsTPMrzPKsTPPrzPPsjPOsTPLsTPKrjPK\nrzPLsDPMsDPMrTPKrzPIrDPIrTPKrzPNrzPLrDPIrDPGqTPJrDPLrjPNrjPMrzPMqzPIqjPIrDPL\nrTPMrjPNrjPMqzPJrDPKsDPJsTPLsDPLsDPKsTPIrTPHrzPIsjPNsDPKsDPIrTPGqzPGqzPKrTPK\nrTPHrjPEqzPEqzPErDPFrTPJsDPFsDPErjPCqzPCrjPBrzPCsTPCsDO9sDO7rzO5szO6sDO7sjO4\nsjO2sDO1rTOzrzO2rzO2rjOzrTOwrDOtrDOvqzOurTOyrTOvrjOuqTOrqjOsqTOurDOvrDOwrDOw\nrDOvqzOzqzO3rTO7sTO9sTO/sjPCtTPFuDPJvDPNvTPOvjPQvTPPvTPSvzPXwDPYwzPYwzPXwTPW\nwjPUwzPZxDPaxDPYxDPYwjPWwjPYwjPawTPdxDPYwzPXwTPWwDPYvzPYwjPcwzPawzPawDPXvzPX\nwzPZwjPbxTPawjPavzPWvjPWwDPXwDPXwDPYvzPVujPTujPWvDPWvTPWvjPVvTPTvDPTuDPSujPW\nujPWuTPSuDPOuTPOtzPPuTPSujPVvDPSuTPQujPPtzPPtzPQujPVuTPTujPQtjPQtDPPtjPQuDPS\ntzPRuDPQtzPStDPOtjPTtzPVujPSujPQujPOtjPLtzPSuzPUuzPRvDPTuTPRtzPRuDPTuTPTuTPV\nuTPTtTPRszPSuTPTuDPTuTPTuDPTuDPStjPSuDPVuzPWuTPTuzPQuzPRuzPQvDPTwjPVwzPUwzPU\nwjPSwzPSxjPXxzPYyTPXyDPZyDPWyTPXyzPazTPbzzPYzDPZyzPYyTPayDPeyzPkyjPfyTPfyDPb\nyTPcyDPeyTPiyzPfzTPc0DPYzDPWyDPWwjPbwjPauzPYuDPVtDPUszPWtDPZtjPXtTPUszPTsjPS\nsTPUszPWszPWszPSsTPRrzPSsDPTtTPVtTPUsjPUsTPSrTPQrzPUsDPTsjPRrzPOqzPIpDPDoTO/\nmzO7mjO1lzOtlDOriDOzfzPFgjPcjTPznUMHs0MaykMw6UNKEkRjSkR6f0SDokRtrEQumjTrXzTI\nDTTHwzPNnDPNmDPMoTPSrjPUsjPPsjPNsDPMrjPOrzPRszPPsjPPsTPMrzPLrjPLrzPMsDPQsjPP\nsTPMrjPKrTPKrjPNsTPNrzPOrjPLrzPKrzPKrjPLsjPOszPPsjPLsTPKsDPMsDPNsDPPsTPOsTPM\nrzPKrzPMsDPNsTPOszPNtTPNszPJsTPKsjPLszPMtTPMszPJsTPKsTPMszPPtTPNtTPLszPLsTPK\nsjPLsjPMtzPKtTPLszPKsTPItDPHszPItTPHtDPGsjPCtDPDtTPEtTPEtTPCtTO/tDO8sjO8sjO/\ntzPAtjO5tTO4szO0sjOzsjO1tTO3tzO1szOztDOysjOxtTOztTO1tzO1tjO1szO0sTO3szO7szO9\ntjPBtzPCtjPDtTPGujPKvTPNwDPOwTPPwDPRvzPRwTPTxTPUxzPZxDPVxTPSxzPVxzPXyDPZyjPY\nyDPZxjPZxTPXxTPZxjPcyDPaxjPXxTPWwjPXxTPcxzPbyDPayTPXxTPVwzPVxDPVxTPaxTPWxzPY\nxDPVwzPUxDPTxTPVxDPVwzPSwTPTwjPTwTPWxTPWxDPVwjPSvjPRvDPSvjPUwDPVwDPSwTPRvzPO\nvTPPvjPQwTPUwDPSwDPSvjPRuzPQvDPRvTPUvjPSvTPQuzPNujPPuzPRvDPUvTPSvTPQvjPOvTPN\nvDPQvTPTwDPSvDPRvDPQujPPtzPRuDPSuzPRuzPQujPPujPRujPRvDPSvDPQuzPRuzPPtDPOuDPS\nuDPWuzPSuzPRujPPuTPOuzPPvjPSvjPSvTPRvTPOvDPOvjPQwDPTxjPSxjPRxDPQwzPPxzPQyDPT\nyTPTyDPSyTPSyjPTyzPXzjPW0jPUzzPX0DPUzTPUzTPWzzPa0TPczTPcyzPbzDPazTPayjPbyzPX\nyDPYzTPUzjPUzzPUyzPWyDPTxDPUwTPQvzPPvTPRuzPSvjPPvTPPuzPOuDPNujPSvDPTvTPSuzPP\nuDPNtzPLtTPNtjPPtzPMtzPOtDPMtTPKtTPQtzPPtjPOuDPOtjPOtDPLtzPNuDPPujPNuTPLtjPI\nszPDsTPAqjO6pzO0nzOymTO7jzPQkTPqoTP8uUMI1EMW9UMsJURGX0RYjURPpEQfnDTeazS0HTSu\n2DO5rDPAnDPDoDPEpjPFrjPFsDPHsjPEsjPCsDPDrzPDqzPFqzPKrzPKsTPHrzPDrzPCrTPErzPG\nszPJsjPHsTPHsTPDsTPGsTPGszPHsjPHsjPGsDPEqzPFrjPHsDPJsTPGsDPFrzPJqzPHrTPHrzPM\nrzPKrzPLrjPHrTPGrzPFrDPIrzPGrjPFrjPErDPCrTPDrzPFsTPEsTPIsTPGsDPDsTPGsTPHrzPD\nrzPCrDPBqTPDrTPFrzPGsTPFsjPErTPDrzO/rzPCsDPEsTPCsTO9rzO8rDO6rTO5sDO8sTO6sDO3\nrzO0qzOwqzOzqzO0rDOyqzOwpjOvpzOvpjOvqTOtpzOtojOspTOtpDOrqDOuqTOxqzOzqjOvpzOx\npjOxpzO1qjO2rDO1rjO1qzO2rDO4rzO7tDPAtjPDtzPDtzPEtzPHuzPJvjPMwTPPwzPPwzPOwDPN\nwjPPwjPSwzPRwjPPwTPNwDPNwTPTwzPSwzPRxTPQwjPOwDPPwjPTwTPVxTPUxDPQwzPOxDPNxzPP\nyDPQxjPRxTPPwzPNvzPOwzPRxDPSxDPOwTPMvzPJvTPIvzPJwTPMwDPKvTPNvjPLvDPNvzPLvzPM\nwDPLwTPLvTPJvTPKuzPLvTPNvzPNvjPLwTPJvTPGvjPJvjPMvjPKvjPLvTPKvDPLvjPLwDPOwTPL\nvzPLvTPKuTPKuzPLvDPNvTPMwDPNvzPKujPKvjPHwTPLwTPMvjPLvjPKvTPLvTPMvjPOvjPLvjPL\nvDPKvDPLvDPNvzPPvzPNvzPJuzPJujPJvDPNvjPNwDPMwjPLwzPHwzPIyTPLyjPMzTPNzDPOyzPN\nzDPOzjPQ0TPS0TPR1DPT0TPR0TPQ1DPT0jPV0zPR0TPSzzPTzTPV0DPX0jPY0jPWzjPTzTPSzjPT\n0jPV1zPW2TPR1jPQ0jPNyjPPyjPRxzPSxzPRwjPPvjPKvDPMvDPOuzPQujPQujPNvDPMuTPLuzPN\nvDPPvDPPuzPMuTPNtjPMuTPNtjPQuzPQvDPMuDPMtDPOuDPQuzPRujPQujPNuTPKtDPHsjPGsTPC\nqzO+pTO3oTO2mjO6kzPMlDPlnTP8r0MHxUMT4EMlCEQ/P0Rad0RnoERasUQjnzTcaDSzGjSx1TO7\nqzPCnDPGnjPJpjPLsDPRsjPOsTPLsTPNsDPPsjPQtDPQszPOszPMsDPLrjPJrjPNsjPQsjPPrzPM\nrzPMrTPLrjPOsTPOsTPPsDPOrTPLrTPNrTPOsDPPsjPPsjPNrjPMrTPOrzPQsTPVsTPSsTPOrzPO\nrjPNrjPQsDPUsjPRsTPRrjPQqzPNrTPPrzPTrjPSrzPRrTPQqzPQqzPQrjPSsTPPsjPNsDPOrjPO\nrjPRsDPQsjPRrjPNrDPNrDPNrTPOrTPRrzPMrDPNrTPKqzPHrjPHsDPIrzPHsDPHsDPDrjPFsDPH\nsTPGsTPDrzPArjO9qzO8qzPBrjPBrjO+rDO7qjO6pzO5qDO3qTO5qjO3qjO2pjO1pzO1pzO2qTO5\nqTO4pzO8qDO8pjO+qjPBqjPGrTPJsDPLsDPMszPPtzPTvTPXvjPYvzPavjPYvjPbwjPdxTPgxzPh\nxjPfxjPgwjPexTPixzPjyDPixDPjxjPjxTPhxjPiyDPlyTPjyTPjxjPixjPjxzPkyjPmyjPlyjPk\nyTPjxjPfxzPhyTPjyTPixjPgxTPgwzPgxTPjxTPkxzPixjPfxDPewzPfwjPfxTPixDPiwzPfwjPe\nvzPcvzPfwTPhwjPgwTPfwTPdvzPcwDPfwjPiwDPewTPevjPbvjPdwDPdwjPgwjPfwjPevjPcvTPd\nvjPewDPgvzPgvzPevjPavTPfvjPgvzPhvzPgwDPhvzPfvjPbvzPdwTPiwzPhvzPfwTPevTPevjPf\nwjPiwDPgvjPevjPdvTPcvjPhvjPiwDPjwDPgvjPfvjPgvzPgwTPjwTPiwTPivjPgvjPgwDPiwTPi\nwzPiwzPhxTPgwTPgxDPiyTPmzTPizTPhzDPgyzPizTPn0TPo0jPp0zPn1DPl1DPk1TPm2DPr1zPr\n1zPs0zPr0TPu0DPw0jPx1TPu0DPu0DPszjPs0TPt1jPu2DPq1DPnzTPmyTPoxzPoxDPqwzPqwDPo\nvjPmvzPkwDPjvjPnvjPmvTPivDPjuzPkvDPkvTPowDPlvzPjvTPguzPiuzPluzPnvTPlvDPjuzPi\nuTPgvDPjvDPlvDPlvDPnuzPguTPdtzPZtjPWrzPSpzPKoDPGnTPImDPZlTP2m0MRrUMnyEM95UNU\nDURxPESNdESgokSfvUR3uEQvmzTxWTTaBDTbxTPhpzPeojPfqzPhtDPjuDPhuDPatjPYtDPZtDPd\ntTPdtjPctzPbtjPYszPZszPYtTPZtjPatjPZszPYsTPYszPaszPcsjPbszPZsTPWrjPWsDPdsTPa\ntDPbsTPbsTPZsDPYsDPZsTPcsjPasjPZsTParzPZsjPdszPdtTPbtTPatDPZsjPaszPbtjPetjPe\ntjPatTPYszPYtjPcsjPdtTPZtjPdtDPasjPasjPaszPctTPatTPWszPXsTPYsjPWszPZtTPXtDPV\nszPSsjPVtDPTtDPXtjPVtjPRtzPPsjPPtzPQtzPPuDPRtTPMtDPLsDPKsjPLtTPLtTPKtjPHszPE\nsjPFsjPFsjPFsjPDtTPCszPAsTO/tDPAtjPCtTPAtTPAsjO/rzPCtTPItjPIuDPItTPLszPLtDPO\ntjPTuDPYuzPZuzPavjPcvjPewTPiwjPlxTPpxzPnxzPmxTPoyDPryjPsyDPsyDPsyDPpxjPoxjPr\nyDPsyTPryDPpxzPoxjPqxjPryDPtyDPsxzPqxjPoxDPoxTPpxzPryDPrxzPtxzPrxTPoxzPpyDPr\nyTPqyDPnxjPpwjPmwzPpxzPtyjPsyjPqyTPpxzPpxzPryjPsyzPqyzPsyzPsyDPryzPtzzPt0TPt\n0TPqzjPpzjPqzzPr1TPr1DPpzzPpzTPl0jPn1zPl1jPn1DPm0jPi0DPh0DPfzzPfzjPeyjPdxzPe\nwTPdwDPewDPfwjPgvjPgvDPeuzPcuDPetzPhuDPhujPguTPgtTPdszPetTPhtjPitzPgtzPhtjPf\ntDPguDPiujPiuTPjuTPhujPftzPhujPlujPmvDPjuTPhujPgtTPgtzPdtTPasDPRqjPOoTPFmDPB\nmDPFkjPajjPvlEMMp0Mjw0M15ENMBURhNER2ZkSFk0SFqURkr0QpkzTxUDTV+zPXvTPcoDPdojPf\nrTPjtTPjtzPgszPfsDPetDPhsjPhtTPhszPesTPdrzPesjPhtDPhszPgszPfsTPcsDPdrzPesDPg\nsjPgsjPesTPcsDPcsjPeszPfsjPfszPdrjPcrDPbrzPerjPgsjPfsjPdsjPdsDPdsDPcsjPetTPg\ntDPesTPcsDPbsjPesDPgsjPcsTPcrjPbrTPbrzPfszPhszPetDPdsDPZsDPZsTPasjPdtDPdtTPa\nsTPasTPaszPbtDPatTPVszPUsjPVsDPTsDPVszPYtDPSsTPTsjPPsDPQsTPPszPUtDPPszPMsTPI\nrzPIsDPHsjPKtDPHtDPFszPDrzPDsTPBsDPDsjPCsDO+rzO/qzO+rDPBrzPCsDPBrzPCrzPArTPD\nsDPGsjPJtDPKszPLsTPLrzPNsjPPtjPTtjPVtjPVszPVtjPWuTPXuzPbvDPcvTPavDPauTPevTPh\nvzPkwjPjwzPfwzPgwDPgwTPiwjPjwzPkwzPivjPivzPeuzPhvzPjwTPmwTPkwzPiwjPjwjPixDPl\nwzPkwzPhwTPiwDPfvzPjwTPjwzPhwTPgvzPgvzPdvjPhwTPhwTPiwjPgvjPfvDPfvTPdvjPfuzPf\nuTPftzPetjPfuzPgvDPgvDPfuzPeuDPZtzPbuDPcuDPeuzPfuTPbtzPcujPbuDPeujPdvDPduzPd\nuTPctjPdujPhujPgujPeuzPcujPYuTPZuDPfuzPguTPgujPfuDPbtjPauTPcuTPeujPeuTPeuDPc\nsjPcszPeuDPcuDPctjPYtjPZsjPZtTPhtjPjujPfvDPcuzPbuDPcuDPeujPgujPgvTPeuDPctzPa\ntzPcuDPfuDPetzPbtTPZszPbszPbtzPbtjPbtTPatjPctTPatzPauTPcuTPauDPatzPZtjPZuDPb\nujPdvDPZuzPcvDPcujPbuzPaujPduDPaujPauDPWtjPXuDPbuDPcuTPcuDPatTPVtTPUtjPXujPZ\nuTPauDPZtzPVtTPRtjPWtzPYuDPWuTPXuDPVuDPVujPXvDPYuzPauzPUuTPTuDPTuDPXtzPYuzPX\nuTPXujPWuDPWuTPZuDPZuzPZvTPYvjPTvjPTwjPXwzPaxDPZwzPaxTPYwzPbxzPcyTPfyzPezTPc\nzTPdzDPeyzPfzTPizTPhzDPfyDPexjPfyDPfyjPhzTPeyTPcxjPewDPfxDPgxTPgyjPcyzPayjPX\nxzPaxDPawjPewTPbwDPaujPZtjPTtzPVtzPYtzPXtjPXtjPXtjPUtDPWuDPWtTPWtTPVsDPTrDPR\nrzPSsDPXszPVtDPTsDPTrTPUrzPUsTPVsTPTsTPTrjPNqjPJqDPGpTPGnjPBnzO+mDPDjjPPjTPp\nlzP7rEMGw0MQ2kMf/EM1LERNYURkj0RtqURasUQrnjTucDS/LTSy8jOzxzO3qzO9nDPFkjPHlTPK\nnDPLozPKpjPJpjPHqTPLrDPOrjPMrjPMrTPLrDPKqzPLrDPPqjPMqjPNqDPIpjPMpjPOqjPOqjPN\nqjPNpzPMpzPMqDPNqzPTqjPQqjPPqzPLpzPJpzPOqjPPqTPSqTPQpzPNpzPOqTPOqjPPqzPRqjPQ\nqjPOqDPOrDPPqjPUqzPPqjPPqDPQqDPNqjPPqjPTrTPQqzPOqjPMpTPLpzPNpzPQqjPOqjPOqDPL\nqDPMqTPMqjPLrTPJrTPKqzPKqzPKrDPKrzPPrzPLrTPLrTPKqzPHqjPMrzPPrzPNrzPLrzPHqjPF\nrTPErjPFrTPHqjPApzO/ozO9pDO9pjO+pTO6pDO7ozO3nzO0nTO1oTO1njOznDOznTOwmTOwnDOx\nnzOynjOynzOwnDOvnDOunjO0oDO5pDO6pDO8ojO7ozO9qDPCqjPHqzPIrjPKrjPNsDPPsjPRtDPW\nuTPVujPUuTPUujPVvDPavjPcvzPcwzPbwDPZwTPZwzPaxDPewzPewzPbwjPbvjPbwjPcwTPewTPa\nwDPcvzPZvzPavzPewjPewjPdwTPavzPZvjPavzPbvzPbwTPcwDPbvjPavTPXvjPZwTPbwDPbwDPb\nvTPXvTPXvzPcvzPZwDPZwDPXvzPWujPTuzPWuzPYvTPYuzPXuTPWuTPTuTPWuzPYvTPYvTPXuzPW\nuTPYvDPZvTPbvjPXvTPWuzPUujPVujPXvDPYvTPVvjPWuDPTuTPUuzPVvTPYuzPWujPXuDPVtDPV\ntjPVuzPYuzPYujPWuTPUtzPWuDPZuzPYuzPaujPWuDPUuDPVujPYuTPbvDPZuzPYuTPYuTPXuTPZ\nvDPbvDPauzPZtzPYtjPYujPYvjPawDPYwTPaxTPYwzPZxTPcxDPgxzPcyTPczDPbyTPcyzPgzDPj\nzjPhzzPezTPeyzPhzDPjzDPmzjPlzDPkyDPlyDPkyTPkxzPnyDPmzTPizzPfzzPfzDPfxzPhxjPi\nxDPfwDPcvTPZuTPdujPeuTPduTPbtTPZszPatDPduDPbujPauDPXtzPVtjPVtjPZtzPcuDPatzPY\ntjPYszPVszPYtzPcuDPZtDPYszPXsTPWsTPYszPXtDPRsTPMqzPHozPEnDO/mTPAljPGkDPaizP1\nlkMKrkMezUMx60NFFURZR0RqeER3okRoskQ3pjTvdDTEJTS91zPHpjPOlzPPnTPRozPVqTPSrTPS\nrTPQrTPRsDPRsTPPrzPNqzPOqTPQrTPTrTPSrTPOrTPQqjPNrDPSrjPTrzPTrDPTrjPSrDPQsDPT\nsTPVszPVsDPTsDPRsDPQsDPTsTPXsDPWsDPTsDPSrjPRsTPTrjPVsDPUsTPSrzPRrjPSrTPVrzPV\nsDPVsTPTrzPRrTPRrzPSrTPVrjPTrzPTrzPRrjPPrzPQsDPTsTPWrzPSrzPSsDPPsTPUsjPTsTPR\nsjPPsTPOrDPOrTPQrzPQsDPPsDPOrTPKrDPKrjPLsTPMsDPIrzPFrTPFqTPBrTPCrTPDsDPCrzO/\nrDO+qjO6qzO8rjO9rjO6rzO6rTO2qzO3qzO5rDO9rjO5rjO3rDO2qjO4qzO9rDPBrzPBrTPDrjPH\nrjPHszPKtjPQuDPSujPUujPUujPYvTPcwDPdwzPcwTPbwTPawDPbwzPcwzPdxTPexjPfxTPdxTPe\nxzPfxzPhyjPgyDPgyDPfxTPfyDPgxzPjyTPixzPgxTPfwzPdxTPixzPkxzPhxjPgxDPdwjPdxTPe\nxDPgxjPhxzPfwzPdwjPcxDPexTPfwzPexDPbwzPbwDPcwDPdwjPexDPcwjPbwDPYvDPZvjPbwjPd\nwTPcvzPbvzPXuzPWvjPawDPbwDPavTPYvTPXuTPVvDPYwDPcwTPbvjPYvDPXvDPYujPXvjPavjPa\nvDPcujPXuTPYuzPZvTPcvTPbvDPbvDPYuzPYvTPcvTPcvzPbvzPbvTPYvDPZvDPdwDPdwTPbwDPa\nvTPZvTPXwDPbvzPgwTPewDPawDPauzPavTPcwDPewjPgwDPewDPbvDPZvjPcwDPdwjPewjPewjPZ\nxTPYyDPczTPezjPdzjPczTPczDPe0DPh1DPl0jPj0jPg1TPg1DPg0zPk0jPo0jPo0TPmzzPmzTPn\n0DPn0TPpzzPq0TPm0jPj1DPh2TPk1DPkzzPjzDPiyjPgxjPfxDPgwzPiwzPfwDPbvjPcujPbujPe\nvTPhvTPdvTPavDPZujPZujPcuzPdvTPcuzPcuTPatjPeujPcuzPdvTPcvTPbvTPYuTPZuTPYuzPT\nuTPNsTPFpjO+oDO8mzPDlzPZkzPznEMOsUMkzUM58kNTHURvVUSGiUSMr0RvuUQqnzTnXjTLBDTQ\nvzPVojPVnzPSrjPUtzPWuTPRtzPRtDPRszPStDPTtjPWtjPVtTPTszPQsTPOszPStDPSszPTtTPS\nsjPQrzPRrzPSsjPTszPSszPPsjPRrjPRsDPUsjPUszPTszPSsTPPsjPTsTPUtDPWtTPWtDPUszPQ\nsDPRszPTtDPWtTPYtDPTsTPTsTPTszPTtTPVtjPVtzPRszPQsTPQszPRszPUtjPTtTPRtjPPtTPP\ntTPStjPTuTPUtzPPtDPOtTPNtjPNtDPQtzPOtjPMtTPJsjPHtDPJtTPItDPGtjPEtTPDtDPBszPC\nszPBtjO/tTO9tTO6tDO7tDO8tDO9tDO6tTO4sjO2sTO3szO4szO7tTO8tTO6szO5szO7sjO/tjPD\ntzPEtzPHtTPHszPIujPLuzPSvzPRvzPQvjPPvzPTvzPVwTPZwTPcwTPcxDPaxDPcxzPfyjPkyzPh\nzDPfyTPgxzPhyzPjzTPlzjPiyjPfyDPexzPixzPjyDPjyjPjyjPgyjPexzPeyDPhyTPlyjPjyzPh\nyTPfxjPcxzPfxzPiyTPgyjPiyDPexTPdyDPfyjPhyjPfyTPdxzPcxDPdxTPfxjPgxTPfxDPbxjPZ\nwzPbxTPbxjPexTPdxjPewjPbwDPcwTPbwTPcxDPdwzPbwTPavjPbwDPewzPgwTPbwzPbwTPavzPY\nwjPZxTPfxDPdwzPcwjPavzPZwTPawTPgwzPdwzPfvzPbwDPcwDPcwjPhwzPewDPcwDPcwDPbwjPf\nwzPixjPgxzPfxjPcwzPcwjPfxDPixDPhwjPhwTPewTPdwjPfxTPhxDPixTPhwTPfwjPfxjPgyzPg\n0DPfzTPe0DPdzjPg0zPl0zPk1TPj1jPk2DPj2TPl2TPn3DPp3TPp3DPn1zPm1TPr1jPt1jPt1jPt\n1jPt1TPt0zPp1jPo3DPo3jPm2zPl0DPnzTPkzTPlyjPoyTPixzPixDPhxDPgwTPjwzPkxDPjxTPj\nxDPgwTPfwjPhwjPjxDPhxDPhwzPewTPfvzPgwDPhwDPgwDPevzPevDPfvTPfvzPjwTPewDPauzPT\ntjPOsTPKqzPIpzPDozPGmjPYljPxn0MItkMb0UMr7kNAFURXS0Rsg0R0pERdrUQdkzThWjTHDDTO\nyjPYqjPcpDParTPaszPbtzPZuTPbuTPduzPaujPZujPXuDPXuzPbvDPfvDPbvTPavTPWuTPWuzPY\nvDPavTPbvDPZujPWtzPWuDPatzPcujPauzPZtzPVuDPVujPZuTPbujPcuTPbujPYuDPXvTPavTPc\nvjPbvDPZujPZujPZuzPavTPbuzPZuTPZuTPXtjPYuTPaujPbuzPZtzPWtzPVtjPVtzPXuTPauzPa\nuzPXuzPUvDPVvTPXvzPWvTPUuzPSujPQujPNuTPQuTPTuDPSujPOuDPOtzPMuzPMuzPNvjPMujPH\nuzPFuTPEujPHvDPIvTPGujPDtzPBtDPAszPCuTPDuDPCuTPAtjO/szO9tjPAtjPEujPEuzPEtzPH\ntzPIuDPMuzPQvjPRvjPTvjPSvTPTwTPawjPcxzPbxjPcxjPZxDPcyDPeyTPgzDPezDPeyjPcyzPc\nzTPezjPhzzPhzzPgzTPcyzPdzDPfzTPg0DPezjPdzTPayTPayTPdyzPfyjPdyTPcyDPbxjPbyDPb\nyTPfyjPbyjPbyDPXxjPWyDPZxzPeyTPcxjPbyDPaxjPYyDPYxzPZyTPYyDPXxTPWwzPVxDPXxDPX\nwzPUwTPVwDPTwjPVwjPWxDPawjPXwjPVwDPUvzPTwjPWwDPYwjPXwjPVwTPUvzPTwTPVwzPXwTPZ\nwjPVwDPSvzPRvzPUwDPXwzPUwzPSxDPQwTPRxDPVwjPWwTPXwzPXwjPWwDPVwjPUxDPXxTPUxDPS\nwTPTvzPTvzPZwzPZwjPUxjPSwTPOvzPQwDPTxjPWyDPWzDPSzDPRyzPQzDPWzjPZ0jPZ1DPa1DPY\n0TPZ1DPc1zPc1zPa1jPa1jPc0jPb0DPf0jPf0zPd0TPbzjPYyzPZzDPbzzPc1TPZ1TPZzzPVyDPY\nyTPWyTPZxTPTwjPRvzPPvDPPvDPUvzPSwTPUwjPTwTPQvjPTvjPWvzPUvzPSvTPSuzPQujPPujPP\nujPQuzPRujPQtzPNuDPNujPOuTPSuzPQuzPOujPLtzPGtDPCrzPDqzO9qDO5ojO9mDPKlDPgnjP2\nskMCzEMN6UMbEUQwSERHe0RPnEQzpzT9kDTFUjSvBjSyzTO8rTPDojPCozPFqTPFsTPItTPKtjPL\ntTPHtTPGsjPGsDPGtDPHszPGszPGszPHszPHtjPHtjPLuDPLtDPJtDPHszPItjPKtjPKtzPJtTPK\nszPHsjPEsjPIszPJszPHsTPHsjPFsDPGrzPH";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8atr__b64S4773 = "EnAD/ChOAAA7BCUFJAUcBR0FHAUmBesgZgUwBSQFHAUWBQAA";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN3heaS4774 = "101 2 360 3600\n101.dat 212 200 11 1024 955 -11656 0 MLII\n101.dat 212 200 11 1024 992 -26016 0 V1\n# 75 F 1011 654 x1\n# Diapres";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8dat__b64S4775 = "uzPguzPguzPguzPguzPguzPguzPguzPgvjPiwDPjwDPevzPcvjPevzPiwTPgwzPexDPbwTPZwDPb\nwTPbxDPdxjPYxjPaxTPXxjPZxTPdxzPdzTPa0jPY2DPV2TPW4DPW4DPa3zPU2DPT2DPP1jPR1jPV\n1zPT1jPR1jPQ1DPPzjPTzjPVzjPXzDPXyzPXyTPZwzPawDPdvjPcwDPcwDPYwTPYvDPbujPcvTPd\nwDPYwjPYvTPXuzPXujPYujPZuTPVujPVujPUtjPVuDPUuzPUvzPUvzPUvTPStjPPsDPRsDPSsTPS\nujPQ1jPQ/jPQMTTPajTOqjTH2TTB1TS1ozSwYDSuKjS3/jPF4zPS2zPY0DPYxzPVxzPXxzPZxjPc\nxDPavTPYuDPYuDPbszPcsTPZrTPWqjPSqTPTrzPYrjPXrzPWrTPTqDPTqjPWrTParDParTPTrDPS\nqjPPqDPRqzPTrTPTqzPQqjPOqzPOrTPSrDPUrTPSrDPRrDPQqTPTrTPWrTPYsDPbsTParjPWqzPZ\nrTPcrzPdsTPcsDPZrjPYrDPbrjPZsTPZtDPWsjPVsDPUrTPWrDPXszPWtTPUtDPXtTPVtzPWujPW\nujPVujPUvDPRujPPujPOvzPNwDPQwjPOwjPPwjPQwzPQxzPOyjPQyzPPyzPSzTPR0DPS1DPT1jPW\n1zPX2jPX3TPY3TPX3zPW4TPY4zPY5jPY5zPV5TPT5zPT6jPV7jPV6zPT6DPQ6DPM6DPN6jPR6jPS\n5jPS4DPP3zPN3jPQ3jPT3DPV1zPR0zPM0TPLzzPOzjPQzTPRyzPRyTPOxzPMxTPPxjPVwzPVwTPT\nvjPOvDPTvzPUvzPawTPbwjPbvTPYuTPXuTPatzPduzPduzPavjPXujPXuTPbvDPcuzPZuzPWujPT\nujPTujPYuzPavjPXvDPVujPUuDPWujPavDPavjPVwDPRvzPRwDPRvzPXwDPXwTPTvzPSuzPQujPR\nvjPVwDPYwzPUwzPWxDPUwDPWvzPZvzPbwzPbxjPbwzPYwDPavzPdvzPewjPbwjPcwjPbvzPawjPd\nwjPdwTPbwjPZwDPWvjPYwDPYwTPZwTPVwTPVvDPWvDPWvzPYwjPYwzPYwDPXwDPUvjPTvjPQvTPQ\nwDPRwDPQvjPPvDPPuzPRvTPTwDPRvjPRvzPTwDPUvzPWvzPXwTPWwTPbwDPZvTPZvTPavzPcwDPc\nvjPfvDPcujPavjPavTPbvzPYwjPXvDPXuTPUvTPWwDPVwzPXwjPWwTPYwDPWujPTwTPYwDPZwDPX\nwDPVwDPUwDPOwjPUwjPTwTPRwTPTwjPSxTPTyDPTyDPRxjPSxTPTxTPRxzPUyTPV0DPW1DPX1TPX\n1TPb3TPc4zPc5DPb4jPd2zPb1jPa1TPb1TPa1zPa1jPY1TPY0TPVzTPWzjPXzjPV0DPWzTPTyjPV\nyTPUxDPUxDPUvzPUwDPTvzPTwTPSwzPQwzPPwTPSwDPQuTPMujPOujPOvTPNwDPQvzPNvDPPujPP\nvzPTwzPUwjPZvzPUuDPVuTPUuDPauTPduDPftjPayjPb7zPbGzTbTTTbijTVvTTLzDTAsjS2eTSy\nRTS5FzTC9TPL5DPS2zPW0TPZ0DPZzjPYyjPVxDPTwTPTvDPWtjPVtDPTrzPOsTPOszPRtTPXtzPV\ntTPSsTPPrTPPrDPSrzPYsjPXrjPXsDPVrjPZsjPesTPdsjPdsTPbrTPaqzPcrDPdsTPgsjPcsDPa\nrzPYrzPZsTPYszPYszPaszPXsDPXrzPYrzPYsDPasjPXszPXsDPUrTPUrzPVsjPUtTPStjPRszPS\nsDPSszPStjPTuDPTtzPRtzPTtTPTtDPSuTPTvDPVvDPVvTPXuzPZvTPZwDPbwTPbvjPcwTPYvjPa\nwTPcxDPeyTPdzTPe0DPbzTPZzzPX0TPb1DPX1jPZ1jPU1TPV1zPV2zPW3jPV4jPW5DPV4zPS5DPS\n6TPT6DPS5zPP6TPN5jPK6DPN6DPO5zPO6TPQ5jPO5zPM5zPN5jPQ5DPT4DPV3jPT2jPU2TPX2jPZ\n3DPb2TPb0zPb0TPa0DPc0TPf0TPf0DPgyjPcyTPbyDPZyTPcyTPdyDPaxDPZwjPZwjPZwzPbxTPf\nxTPcwjPYwDPYwzPYxDPaxTPbwTPawTPUwDPSwzPWwzPWxTPYwjPXwzPTxDPSwzPUxDPYwjPcxTPb\nxTPXxTPXxjPbxzPgyDPgyTPeyTPexzPexjPiyTPjyDPiyjPexzPdxTPdxTPgyTPiyjPfyzPeyzPZ\nyjPayzPbyjPfzDPgzDPdyzPbxzPbxzPdyTPdzDPbyzPXyDPUxzPVyDPYyzPZyzPXyzPWyzPVyzPW\nyjPZyjPazTPZyzPYyDPYxjPbyDPfyjPiyjPhyzPgyzPdxTPfyDPhxzPkyzPhyzPhyDPfxzPgxzPi\nyTPiyTPeyTPcyTPYxzPcxzPeyjPgyzPcyjPayTPbxzPayDPdyzPgyzPcyTPbyjPayTPYyTPXyTPa\nzDPayzPWyTPTxzPTyDPWyDPazDPYyjPXyTPVyDPUyDPYyjPdzTPf0zPf0TPdzzPd0DPi1DPk1jPj\n1TPi1DPi0zPg0TPk0jPo1DPk2jPh3DPd2zPb4jPh6TPj6zPh7DPd5zPZ4jPa4TPc4jPf4DPd3TPc\n2zPX2DPY2jPd2jPb3DPY2TPV1jPR0zPS1DPW0zPX0DPX0DPUzDPUxjPSxzPXyDPWyzPWyTPYxTPW\nwzPYxTPexjPgyTPgxzPexTPdwzPawDPhwzPixTPhxDPgwzPbwzPcxTPexzPixjPhwjPcvDPctjPb\ntzPgxjPg4jPgDTTfOzTcbDTaqDTY2TTV6TTL0DS9mTS3YDS6LDTCAzTQ8DPY6TPa2zPW0TPUzzPY\n0TPa0DPczDPcxDPauzPbujPgtzPiujPhtzPitTPhsjPjtTPmtjPmtjPltTPkszPisjPisTPlsDPm\nsjPjsjPgsDPhsDPhsjPfszPiszPgszPhsTPgrjPhsDPgsjPiszPgsTPgsTPerzPbrzPcsjPctDPc\ntDPasTPasDPbrjPbsjPdszPetTPeszPcsTPfsTPhsjPhtDPiszPlsjPmsTPlszPntTPntzPptzPo\ntjPmtjPmtzPmujPovDPmuzPnuzPjuDPhujPhwDPjwzPmxjPkxDPixjPgxTPhyDPjzTPm0TPizzPd\nzzPb0TPb0zPe1zPg3DPf3DPc2jPb3jPb4TPh4zPg5DPe4jPc5DPa4zPf5TPh6jPk5jPm5zPi5jPi\n5TPj6DPk6DPk6DPn4zPj3zPi3jPk3TPo3TPo2jPm1TPi0zPh0TPizjPlzzPlyzPiyjPhxTPiwTPm\nwzPoxTPoxDPnwTPjvzPhvzPivzPlvzPjvjPgvDPfuTPeuDPgujPjvTPluTPhuDPftzPgtzPjuzPn\nujPouDPquDPnuTPpujPpuzPtvTPtuzPstzPptTPptzPuujPvuTPuuzPrujPnujPnuTPruzPqvjPo\nvzPnvjPkujPjujPnujPqvDPovDPoujPnuTPjuzPlvTPmvjPjvDPkvDPdujPcvDPivzPlvzPlwDPj\nvDPfuTPfuDPguTPluzPovjPlvTPkuzPkuzPnujPovjPsvjPtuzPsuzPpujPrvDPvuzPyuzPwuzPp\nujPnuzPpuzPtvTPruTPquDPqtzPktzPkuDPoujPruTPquTPpuTPnujPmuzPrvDPpuTPptjPltDPj\ntDPktTPmtzPmuDPkuTPhuTPftzPgtzPluzPpvDPouDPjszPitDPiuDPquzPruzPrtzPrtTPqszPq\nuTPuujPyujPwuDPstjPrtjPsuTPxujPxujPttzPrtzPpuDPqvTPrvzPuvjPrvzPrvjPqwTPpwzPt\nwjPvwDPsvzPnwDPmwjPmyDPryzPozzPn0DPj0jPh0jPj0zPp1DPp0TPnzjPkyzPfyTPizTPmzDPq\nzTPqyjPoxDPqwTPswTPtwDPvvzPwvTPuuTPstzPttzPvtDPusjPssDPrsTPstDPstTPtszPsrTPq\nrDPprDPpqzPrrTPtrzPtrjPsqzPpqjPprjPqsTPrsDPprDPkqzPkqTPlpjPnpTPqozPrpjPnrjPl\nyzPl+zPrKTTsXDTqjzTlwzTe2zTayjTXlzTWXDTVJjTW9jPc2zPl0zPvzjP0yDP0vzPxujPuuTPu\nujPxtzPxszPxqzPwpzPupzPupTPtpjPupTPuoDPunTPsnzPsoTPvojPvojPwoDPtmzPpnDPmnjPm\noDPmnTPmnDPmnjPknjPloTPlozPmoTPloTPknzPlnjPloDPooTPpozProTPtnjPuoTPvozPxoTPx\nnzPynzPxnzPyoTPxojPzozPyoTPzoTPxoDPvojPvoTPvpDPrpDProzPrnzPqoTPsojPspTPsozPt\npTPspDPspDPspTPtqTPrqTPpqjPlqTPkqTPkrTPmrjPmsDPmsTPmrjPmsDPktDPnuTPmuTPotTPo\nuTPnuzPpwDPrwzPsxjPuxjPuyDPryTPtzTPt0TPu0TPu0TPtzzPu0DPt1jPs2TPp3DPp2jPo2TPk\n2jPl2zPo3TPo3jPo3DPo2zPl3TPl2jPl2jPm2TPn1jPk0TPfzDPhzTPgzTPjyjPhxTPgwDPfvTPg\nuzPkvzPmvjPnuTPktjPjtjPltTPntzPstTPvtDPssjPsrjPsrzPvrzPvsTPurjPurDPurDPurjPv\nsjPusTPtrzPurTPrrDPrrTPqrjPprTPorDPqqzPpqzPqqzPrsDPrrzPprTPqqzPqrDPqrDPorDPm\nqjPlqjPjqjPhqjPkrzPkrzPjrzPjrTPiqjPjrDPmrTPkrjPjsDPjrTPlrTPnrTPprjPrsjPrsjPq\nsDPsrjPrrTPtsTPuszPssjPsrzPtsTPrsDPrszPrtDPpsjPnsDPnrTPmrjPmsDPnsDPmrjPnrDPm\nrzPmrjPnsDPnsDPnsTPjsDPjrTPhrDPirTPkrjPjrDPhrDPhrDPhqjPjrTPhsTPhsDPhrzPlrDPk\nqTPnqzPmrDPqrTPqrzPprjPoqjPsqjPtsTPsrjPtrDPrqzPqrTPnrzPqrjPrrzPprTPprTPmrTPl\nrzPnszPnrjPorDPmqjPmrDPlrjPlsDPprzPnrDPmrDPhqjPirTPgsDPhrjPirzPgrzPgrTPgsDPg\nrjPirjPirDPgrjPhrzPisjPjtTPltTPmtTPntTPqtTPqtzPquzPtuzPsujPstTPrtjPpvTPrxjPt\nyjPtzjPr0TPp0zPn0zPo0zPnzzPlzzPmzDPjyjPjyTPlyjPmyTPmxjPkwjPgwTPewDPhwDPgvjPh\nuTPdtDPbsjPdsTPcszPdsDPesDPcrDPcqTPcqzPdrjPerDPirDPhqjPhqTPiqjPkrTPmqzPlqTPm\nqDPkqzPmqjPnrDPorjPorDPoqjPkpTPlpDPkojPknjPkoTPjrTPjyjPj9zPkJDTkVjTlkDThxDTc\n3DTW0DTOnjTGYDTEIzTG8TPM0jPSyDPcwzPeuTPctDPasTPcsTPcsTPesDPcqjPapTPcojPdnzPd\nnzPfnzPfmzPgmjPimzPjmTPnnDPmnjPmnjPlnTPlmjPmlzPmmjPpnjPknjPjnzPinjPkmzPjnDPi\nnzPknjPjnjPinTPfnzPgnzPjnzPgnzPgnjPdnjPgnzPiojPhojPdoDPcoTPanjPanjPeojPgpTPc\npjPbpTPYpDPbojPepDPepTPfpzPdozPbojPepDPipjPjqjPkqTPhqzPiqjPjqTPlqjPnrDPmrDPi\nrDPiqzPirjPlsjPjtTPitDPgtjPgtjPetDPgtjPguTPfuzPfuTPbuzPdvDPcwTPdxDPcxTPZyDPY\nyDPWyjPWzjPZzzPWzzPT0TPV0jPU0TPW0zPa1zPY2TPY2TPV2TPV2DPX3DPb3jPb3jPa3jPX2zPY\n2zPZ3TPh3zPi3zPh3DPd3DPZ2zPf2TPh1zPi0jPj0DPezzPayzPdyjPhyjPfxzPewzPbwTPbwTPd\nwTPhwjPiwTPgwDPcvTPbvDPcvDPgvTPfvDPcuzPZuDPUtzPYuTPbujPeuzPcuDPYtTPWtjPbtjPc\ntzPfuDPetzPYtTPbtzPeujPgvjPiuzPjujPgujPfujPguzPlvjPqvTPnvDPluTPitzPjvDPmvjPn\nvTPlvDPhuzPcuzPgvDPhwDPhvjPhvDPfvjPevTPcvTPfvjPivTPivTPevTPcvTPavzPawjPdwTPb\nvzPXwDPYvTPWwDPZwjPbwTPcwDPZwDPWwDPXwDPYwjPcwDPfwDPevjPgvDPdwDPjwjPiwjPivzPj\nvTPfvTPhwTPjwTPlvjPjvjPkvjPivjPgvjPgwjPgwDPfvjPgvjPevjPfvzPgwTPewDPgvzPfvjPe\nvTPgvzPhwzPfwTPfwDPcvjPbvjPbwTPbwTPawjPZvzPXvzPZvzPZwTPdwjPcwTPawDPZvzPbwDPe\nwTPfwTPgwjPhvzPevjPjvzPmvzPnwjPlxDPkwDPhwDPivjPmvzPowjPmwDPkwTPgwTPgwDPhvzPk\nwjPkwzPiwjPdwDPbvjPfwTPhxTPjxjPixjPdwjPexDPgxzPjyDPjyDPfyTPbxzPbyTPbzjPe1DPe\n2DPe2DPa3DPZ4TPc5jPi5zPe5jPh3zPd3DPa2jPf2TPh2jPk2DPk1TPh1DPh0zPj0jPn1TPm0TPn\nzTPlzDPjxzPkxTPnwjPowjPnvzPkvTPjuTPgujPhujPkuDPmuDPitjPetTPduDPiujPnujPltjPi\nszPeszPdtTPduDPetjPdtjPbtjPZtTPYsjPbszPdrzPgqjPgqjPdrTPbxDPe5TPgDzTiNzThZzTf\nnTTbwzTayDTUpDTMajTHNTTIADTO2DPXyjPkxDPqvTPptjPntjPouDPktzPksjPlrTPjpTPioDPh\nojPiozPloDPmoTPknDPjnTPjnzPhnjPhnjPjnDPjmTPgmTPfnDPcnzPcnzPgnjPfmjPemDPfmDPf\nmjPgnTPdnjPcnDPdnDPgmTPhmTPhmDPimDPlmDPklzPomzPonDPnnjPlmTPmmTPklTPomjPrmTPq\nmTPolDPokzPnmDPpmjPpnzPpnzPnnTPjmjPhlzPlmjPnnDPqnTPmmjPimzPjnDPioTPmnjPooDPj\nnzPgnTPbnTPcnTPgnTPgnjPhnTPenzPaojPbpjPgqDPiqDPhpjPdozPbpTPipzPirTPlrDPnrjPj\nrTPjrjPksTPqtjPttzPsuTPpuDPltjPkuTPowDPrwzPpwDPlvzPhvjPgwTPjxTPkxDPkyDPgxzPd\nyDPdyTPjyzPjyzPiyjPhyDPexjPcxTPexTPgwzPgwDPawDPZvTPbvjPevTPjuDPguTPhtzPctDPd\nrzPkrzPnrTPnqDPkqTPipzPnqDPqrDPvqzPupzPopjPopDPppzPtpjPwpTPvozProjProzPqqDPr\nqDPspDPqozPmozPkpTPmpTPqoDPqnjProDPooDPlmzPmnzPqpDPtpTPpozPkoDPgnjPhozPlqTPk\nqjPmpTPhnzPenjPkpDPnpzPnpjPnojPknzPmojPnpjPupzPuqDPvqzPspDPspDPspTPwpTPypTPu\npjPspDPrpTPtqDPxqjPuqjPqpzPnpjPnpjPopzPtpzPupDProjPnpDPoozPqpjPupzPuqjPrpzPl\npDPkpDPmqTPnqDPoqjPlqzPfpzPlpTPlozPqozPoojPlpDPlpTPnpzPqpzPspTPupjPtpzPspjPs\nojPxoDPzpTPvqTPuqDPrpjPtojPwozPypzPupzPqozPqojPpozPsozPtozPuoTPpoDPooDPooTPs\noTPspTPspDPpojPooDPpoDPppDPqpDPopDPopDPnpDPkojPmpjPoqDPnrDPnrTPlqzPnqzPqrDPs\nrzPrsjPssDPurTPusDPytzPywDPzxjPxwzPuuzPxszPvuzPwvDPvvzPwujPvtDPssDPrsjPqtDPq\nsDPrrzPqqjPqpjPqpTPrpjPspDPsojPuoTPonjPloTPmojPnozPnozPpoTPmojPjpTPlpDPnmzPk\nkjPnkjPklTPmnDPpozPspjPuoTPtmjPrlTPtkzPvmDPxlzP1lzP0lDPwlTPxpDPzwjP18DP1JTTz\nXzTtnDTozTTl1TThqjTcZzTaKTTb7TPixjPttDP0rzP2ozPvnzPqmzPpmzPsmzPtmzPrlDPqjzPl\nijPljTPokTPqkTPrkDPrjzPkizPnjTPnjzPrjjPokDPmjzPojjPqjjPukDPvkjPujjPxkDPwjDPt\njjPyjTPzjzP1jTPyjjPvjjPqjDPtjjPskDPtjzPrkDPpjzPokTPokTPsjzPtkTPrkDPqjTPqjzPw\nkjPxlDPrljPmlDPjjjPkjjPnjzPmjzPokTPjkTPhkTPjljPnmDPqlzPrlzPolTPlljPmmDPtnDPv\nnDPwmTPtlzPrlzPunjPxoTPyozPyoDPtojPpojPrpjPupzPvqDPtqTPspzPopzPqqTPtqTPsrDPs\nsTPotDPkuTPnvDPnvjPouzPlvDPhuzPeuzPgvjPiwjPiwzPfxTPdxDPawTPewzPhyDPjxTPhxDPf\nwzPdwjPgwTPkvzPnwDPowDPlujPluDPrtjPutjPwtjPuszPsrzPrrjPsrzPurjPurTPuqTPqpzPo\nojPppzPrpzPtqzPppTPlpDPnozPpozPuozPsozPopTPkpjPjpDPkpjPmpzPlpTPkozPjpDPhozPl\npzPmqjPmqzPmpzPlqDPmpjPopTPpqTPqqjPrqjPrpTPtozPtqDPuqzPsrDPrqDPrpjPsqTPtrDPw\nsDPvsDPtrjPrqzPpqzPprTPorTPpqzPprTPorTPnrTPmsDPosDPrrjPqqzPmqzPirDPgrjPhsDPl\nrjPlqzPhqTPeqDPfsjPlszPntjPnuDPiujPguTPjsjPmrjPrpjPqpDPoozPnozPsqDPssjPvuTPr\nwzPqwTPmtjPpqzPsqTPqqTPorDPmsjPmtjPqtzPtujPotTPmsjPkqzPmrDPorjPmrzPjsTPksTPi\nszPjsjPhszPhtDPhtTPitzPkuDPfuTPeuTPhujPktjPmtTPltDPjszPmtjPouTPqtzPrtjPptDPo\ntDPptzPtvDPxvjPuvTPpuzPlujPnuTPpvzPrwjPrwDPlvjPmwDPlxjPqzTPt0jPt2jPp3TPm2zPm\n3DPn2DPk1zPi1DPg0jPf0TPhzzPlzjPlzjPizTPfzjPfzjPg0DPlzTPmyjPjyTPjyTPlxzPnyDPq\nwzPruzPptzPnuTPotzPqtjPuuTPqtTPrtzPnszPmtDPqtTPtuDPptjPntTPkszPjtTPltzPmuzPn\ntzPkszPjrDPkqDPmpjPotDPn1DPlAjTiQDThizTh2zThETXeEzXW4jTUljTRTjTSGDTb/TPh8zPl\n7DPl3jPl2DPm0zPq0TPryjPswzPruTPqtTPptDPrsTPstDPtsTPrrzPpqzPnrTPorjPprzPpsDPn\nrDPmqjPorTPorTPoqzPrqTPnqzPjqjPirDPkrjPlrzPmrTPirTPeqzPfrjPhsDPjsjPkrzPgrTPg\nrDPhrjPksjPlsjPksTPirTPhrDPksDPosTPsrjPrrDPorDPnrTPnrTPqsjPtsTPqsjPnsTPjsjPo\nsTPosjPnszPlszPisTPhszPjtTPmuDPltTPktjPiuDPjuTPjvjPmwDPowTPjwDPdvzPcwDPeyDPg\nzDPizTPfzDPdyzPazDPf0jPh1zPh2jPf2jPf2jPg2zPj4TPo5TPn6TPm5zPl5zPi6jPo6jPp6zPm\n7jPo7jPm8DPk8DPk7jPl8zPk7jPi7jPe7jPf7DPi6jPi5zPj5jPi4zPf3zPh2jPj2TPk2DPi1jPf\n0jPezzPczDPeyjPfyzPfyjPdyDPexTPevzPhwTPhwjPjxDPhxjPkwjPkwDPkwDPnwzPlwjPkvjPk\nuzPnuTPnvDPnvjPnvTPovzPnvzPlvjPnvjPmwDPlvzPkvjPkvTPjvTPkvjPkwTPkvzPkwDPkwTPk\nvzPkwjPlwTPiwjPjxTPgwzPfwTPdvzPcwjPewjPgwzPfxTPcwjPawzPexTPgxzPhxzPjxzPdxDPe\nwjPjxDPmxTPnyDPlwjPlwjPkxTPpyTPryTPrxjPoxDPnwjPkxDPpyTPnyDPmxzPgxDPcwjPhxDPk\nyDPlxzPjxDPcwzPewjPhxDPkxTPixjPdxzPbxTPcxTPdyTPfyDPfyDPdxDPdwzPbxDPexjPgxzPf\nyDPgxzPfxjPgxDPjxjPmxTPmxjPlxjPkxTPmxDPnxDPoxTPqxjPpxTPnxjPmwjPkxDPkxjPhxzPj\nxzPjwzPixDPhxDPhxTPgyDPhxzPkwzPixDPixTPgyjPhzDPezDPcyjPcxzPcyzPbzjPdzzPdzTPd\nyjPayjPYzjPd0jPe2jPh4jPg5TPh5TPl4TPl4jPn4jPl4jPl4DPh2zPk1jPj1zPm1zPn1TPm0zPl\n0jPj1DPk1jPj0jPjzjPixjPfxDPdxTPgwzPkwzPjvjPhvTPevTPevDPcvTPfvjPhwDPfwTPZvDPa\nvDPYwTPdwTPdvTPbuzPWujPYujPZvTPcvTPevjPfuzPcuTPeuTPitzPjvTPk1zPkAzTiQDTlizTo\n1zTnCTXjBTXY0TTRijTNSDTTFTTa/DPg9TPi7TPf4zPe2zPg1zPh1jPi0TPgyjPexzPdxjPjxDPi\nwzPhwDPcwTPYwzPZwjPauDPdqzPbojPZnTPYnTPZoTPbpTPdpjPepjPepTPcpjPfpzPhqzPlrDPm\nrDPkrDPjrDPjrTPnrTPmrzPmrTPiqTPhqTPkrjPnsDPnrjPmrjPhrDPerTPhrjPkrTPlrTPjrDPg\nrDPeqTPgqTPjqjPkqDPiqTPdqjPcqjPerDPgrzPfsDPfrDPZqTPYpzPbrTPerzPfrjPcrTPbrDPY\nqTPcrjPhsDPhsjPgsjPfrzPdsTPhtjPmtzPouDPnuDPluDPkvjPkwDPpwTPpvzPovjPkwDPiwDPi\nyDPkzjPk0TPm1jPi1jPe0zPf2jPh3zPh3jPh3DPd2TPc1jPf2DPj3TPg4DPa3TPZ3TPV3DPa3jPc\n3zPc4DPc3TPZ2jPZ2TPb2jPd1DPfzTPexDPevDPfvTPkwDPnwTPnvTPkuzPkujPiujPmuDPqtzPp\ntzPqtzPnuTPktjPltjPptzPotzPktTPgszPhszPktjPltDPmsjPirzPfsDPgrzPlrzPkszPjtTPf\nszPcsTPbrTPdsTPdtTPdtzPftjPesTPdsjPesTPgtDPgtTPhtjPhsjPjrzPlszPptjPpuDPouDPp\ntjPptTPnszPqtzPquDPruDPpuTPouTPnuzPnuzPmvDPkvDPkuTPktjPkuDPluTPkujPovTPlvDPk\nvTPhvTPjvDPjvDPktzPjujPdvTPcvTPevzPhvDPhuTPhtTPftTPduzPevzPkvzPkvDPitzPjtjPk\ntTPnuTPptzPstjPrsTPmszPluDPquzPqvzPswTPqwjPnwzPpzTPp1jPs0jPrxjPpuDPirzPiqDPj\npTPmqDPkrDPjsDPjszPiuDPnvjPnxTPlxDPguzPesDPerjPftDPgtzPftjPbtTPdtDPgujPkvDPk\nvDPkvjPkvjPkvjPmwDPqwDPsvzPpvDPnvDPnwTPrxTPtzjPt1zPt3TPp2TPp1TPq1TPo1TPp1TPk\n1DPk0TPjzjPlzjPlzjPlzzPjzjPjyzPixzPlxTPiwzPhwjPfuzPftjPdtTPgtzPeuTPgujPgujPh\nuDPftDPetjPeuDPhuDPktzPmtTPjsjPjsjPltzPouTPruDPntDPktDPotDPqszPqsTPprjPppzPl\nqDPjtzPl3TPnEDTnRjTngzTjwzTe8jTa9DTWxzTRhjTMQzTKCTTQ6zPb5zPj3zPk1DPj0DPdyjPb\nxTPdvjPhuDPjszPdsDPcrzPdrzPerjPjqzPhpjPjoDPgnzPhozPlpjPppzPnqTPnqTPlpzPlqDPn\nqDPppDProzPpoTPnoTPmojPjpjPkpjPopjPlpjPhpjPhqTPkqjPjpzPmpTPjozPioTPhozPjpTPj\npDPnpTPloTPhoTPgojPdpjPgqTPhqDPdqDPdpTPepjPeqDPfrTPdqjPcqDPdpzPgqTPfqzPirDPk\nrTPlqzPlqzPkrDPlrjPmrzPorzPorzPmrzPlsTPntDPptjPquDPptjPltjPmuTPmvjPmwTPlwDPj\nwDPkvzPjwjPlxTPixjPjxzPhxzPixjPkyTPlzTPg0DPh1DPe1TPb1TPg2jPe3TPd3TPc2TPb2DPa\n2TPb4TPe5jPe6DPg6jPc6jPf6jPg6zPk5zPk4zPk4DPj3DPk2zPn2zPo3TPr3zPm3jPl1zPlzzPp\nzDPpyjPoyjPmyDPkxzPlxDPlxTPnxDPnxDPmwTPlwDPivjPlwzPpxDPqwDPmwDPkwTPgvjPkwDPm\nwjPlwDPgvjPgvDPdvTPfvjPiwTPkwjPhwjPfvjPgvTPjvzPowDPowzPnvjPnvjPovjPrwTPtxTPv\nxjPrxDPpxDPnvzPsxDPuxTPtxzPsxDPowzPnxTPqxTPryDPqyzPpyTPmxDPmwzPpwTPqwTPtxDPo\nwjPlwzPjxjPkyDPoyzPoxTPmxzPgwjPexjPeyTPjyjPmyTPjyjPiyDPfwjPgxDPjxjPnxTPmyDPk\nxjPjxTPkyDPryzPvyjPuxTPswzPqwjPpwzPsyDPwxzPwxjPsxTPqxDPpxTPwxjPtyDPryjPoyDPn\nxzPmyDPoyjPrxzPqxTPpxTPnxDPkxTPpxzPsyDPqxzPmxjPixjPgyTPiyTPmyjPmxTPkwDPfvjPi\nwTPjwjPnxDPmwzPkwzPhwzPhxDPmyDPryDPsxjPrxTPpwjPpxjPsxjPvyTPvyjPuyTPrxzPpyDPu\nyjPvyzPvyjPsyDPnyTPozjPqzzPuzDPryzPqyzPozjPl1jPo3TPr4zPt6DPr6zPp6TPn6TPn5jPp\n6DPo5TPi5TPi3zPg3zPi3DPl2zPk1zPk2TPi1jPg1zPg1jPl0zPn0DPmyjPnxjPmxDPowzPqwzPr\nwDPtvzPuvTPqwTPswjPswTPswDPuwDPtvDPrwTPswjPrwjPqvzPpvzPnvTPqvzPnxDPpxDPnwTPp\nvTPpvTPnvDPpuTPptDPqszPqtjPoxDPl5jPmDjToOjTmbTTipjTg1DTc5TTUyzTNkzTHVTTJITTM\n+DPU4zPh4TPn3jPn2zPo1jPozzPryDPtxjPvwTPruzPstjPqsTPrqTPvqjPwqjPurDPsrDPspzPr\nqDPuqTPsqzPoqjPmqDPkqDPmqjPqqjPuqTPpqDPmpTPlpTPnpzPrqTPqqzPprDPmrDPjqjPkqDPn\nrTPqrTPmqjPlqTPjqDPkqTPlqjPnrTPlrDPjrDPhqjPhrDPmrjPrrzPtrjPrrjPpqzPorjPrsjPy\ntDPwszPurzPprTPrrTPtrjPxrzPwsDPurjPqrDPnrjPprjPssTPrsTPprzPnsDPmsjPotDPqtTPp\ntTPptDPptTPntjPntzPouTPlujPkujPjuTPgujPhvTPhwTPkwzPjxDPixDPhyDPiyzPizTPiyzPj\nzDPkyzPlyjPlzzPp0zPn0TPn1TPp1TPr1zPq2jPr3TPq3TPq3DPo3TPr3jPq4jPp5DPo4zPn4jPk\n4DPl4jPn3jPn3jPj3TPj1jPj0DPnzjPpzjPq0DPpzzPmzjPmyTPmzDPoyTPnxjPlwzPiwTPjvjPi\nwDPnvjPovzPjwzPgwTPhvzPivzPlvzPnvjPmwDPmvDPktzPlujPquTPwuTPvujPtuTPquDPpuTPt\nvzPywzPwwDPuvzPtvDPuvDPsvTPwwDPxvjPvuzPruzPqvjPqwjPswTPuvzPrvTPsuzPpvTPswDPs\nvzPsvTPsuzPnujPovTPmvTPowTPmwDPpwTPmvzPjwjPlwjPnwzPkwzPlwjPlvjPmvzPnwTPpxTPo\nxTPqxDPrwjPqxTPsxjPwxjPwwTPvwTPvwjPuyDPuyDPxyDPwwzPwwjPwvzPxvTPtvTPuwTPswDPs\nwTPpwDPrxTPrxzPtxzPpxjPrwzPrwjPowjPsxTPqwzPnwjPnwDPnwDPlvzPnwDPlvzPlwTPiwjPj\nwjPjvjPlwTPnvjPlwTPmvjPmvzPpwDPowzPswTPrwTPswTPuvTPsvzPuvzPvwDPuwjPuwTPwwDPu\nwDPvwjPuxDPsxTPrwDPsvTPrwzPsyTPsyjPryjPpyDPqwzPtwzPuyTPtyTPsyTPtxzPqxjPoyjPo\n1TPm2DPk2zPm4TPo5TPo4zPm3TPn2TPk1TPk0jPjzzPl0DPm0DPn0jPn0jPo0DPpzTPtzTPtyjPt\nyDPtxzPtxDPuwTPtvDPvvDPvvDPtvjPrvDPs";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8atr__b64S4776 = "B3AD/ChOAABMBDkFOwVBBVAFWAVEBTkFOQU2BUkFAAA=";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN3heaS4777 = "119 2 360 3600\n119.dat 212 200 11 1024 825 -6371 0 MLII\n119.dat 212 200 11 1024 930 802 0 V1\n# 51 F 1129 654 x2\n# Pronestyl\n# The PVCs are uniform.";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8dat__b64S4778 = "OTOiOTOiOTOiOTOiOTOiOTOiOTOiNTOiOzOlOzOmPjOnPTOuPjOrOjOtODOsNDOrMzOnMjOmLzOl\nMzOnMTOrNTOvNTOwOTOzOjO0OjOzOTOzNzOvNzOwNTOtNjOuOjOvNDOwNjO0NTOyODO2OjO1OTOz\nNjOxNzOtNTOsOTOuNzOtNzOsOzOuOzO2PDO3QDO6RDO2QDO2RDOzQzO0QzOyRDOzQjOvRTO0STOz\nSzO2TjO2UTO4VDO0UzOzVDOzVzO0VjOuVjOzWDO1XDOyXzO3ZTO6aTO6bzO/czO9dzO+ejO5ejO3\nfDO3fjO3gjO1hzOziDO0kDO3ljO6mDO5nTO4oTO4ojO2pjOwpjOvpzOwqTOuqzOwrTOwszO0tjO0\ntzO3tzO4ujOztjOxsTOvrDOtpzOuojOunjOvlzO0kjO0kTO1ijOzhTO2fjO4dzO2bDO3ZzOwYDOw\nWjOwVzOyVjO2UzO1UTO3UjO2UzOzUjOzTjOzSzOxRzOvRjOqQzOrQjOqRTOtRjOvRjOvRzOxRjOx\nRTOxRDOvRjOtQjOsRTOpQjOrQTOuQDOtQzOuSDO0STO1SzOxSDOySTOwRjOvRTOtQzOtSDOqSTOq\nSzOtTDOsSzOvUDOyUTOvUjOyUjOxUDOvUDOsSzOsTDOqSjOpTDOrTzOuUzOtVjOwVjOtVzOsVTOr\nUzOrUTOrTjOoTTOnTTOmTjOqTzOpUTOuUTOvVDOwUjOvUDOuTjOsTDOpSTOrRjOqRjOqSzOrSDOq\nUDOtTjOuTzOvSzOsTzOrSjOnTDOmSDOlRzOmSDOqRzOrSDOrSDOySzOyTDOwSTOuSDOuRTOqQzOn\nRDOoPzOmQjOnQDOnRDOrRDOrRzOsSjOrSTOuSDOrSTOoSDOnRjOmRDOkRDOmRTOqSTOtSTOsSzOx\nTTOtSzOuTDOrSjOpSjOrSjOnRzOnSjOrTjOtUzOwVzOxXDO3YDO2YjO3ZjO2ZjO2aTO2azO8cDO5\neTO8gDO7hzO/jDO6kjO7kDOyjTOuhjOmhzOjgzOifTOjezOgczOgazOgZDOgVjOlUTOlSjOlSjOo\nRzOlRTOiQjOjQzOhQjOeQTOgQDOgQDOhQzOjRTOmRDOhQzOkQjOiQTOdPzOgPDOePjObPTOcPTOb\nQjOeQTOfQzOjRjOmQzOkPjOiQTOkQjOhQTOfPzOhPTOiOjOlNzOrODOwPjO9TjPJaTPPjjPTvTPM\n+DO5QDSchTR5vTRL3zQf8ST16yTZ0CTOpCTLWiTT+iPflSPrSyP+JzMRKjMmPzM6WjNObTNidjNw\ncjN+aTOJWzOQUDOaSDOdQTOdQTOePzOfQTOiRDOlRTOnQzOsRjOvQDOwQzOxPzOwPjOwPjOuPDOu\nPDOrOzOvPDOvPDOvPjOzPzOzPTOyPjOzPDOyPTOxOzOvODOwNTOuOjOuPjOyPjO0QDO2QDO6RDO5\nQjO6QjO5PTO3PjO0PzO0QjOwQDOyQTOyRjOzRTO4STO5SzO3SzO1TDOzSjOxSjOxSDOuTDOxTTOv\nTzO1TzO4UzO4WTO9WzO9XDO7XjO4XTO5XzO5XjO4YDO6ZDO7ZTPAazO7bzO/dzPAezPBfjO/fjO+\nfjO9fjO/hjO9ijO5kTO8lTPAnDO/nzPBpTPCqjPArzPDrzO8sTO7sTO5szO3tTO3tjO0uDO2vDO4\nvTO4wzO7wjO3uzO2tzO3tDO2rzO1qzO0pTO1nzO4mTO3lTO6kzO+jDO8izO/gzO/fzO6dzO5cDO1\nbTO0ZzOzYzO1YDO0XzO2XzO2XzO1WjO0WzO1WDOzUjOwUTOxTjOyTTOtTjOxSjOxTDOyTDOxSzOz\nTjO1SjOzTDOzSjOvSTOtSTOvRjOtRzOqSjOvTTOwTjOxUjO1UzO0UjOyUTOwTzOxTjOuTjOvUjOt\nVTOxUzO0VjO2VTO6VTO6VjO7VTO9VjO/VDPBVjPFWjPIZjPSdzPZkjPdrjPYzzPJ7DOuDzSQLzRy\nWTRQfjQvpzQM1CTf/CSyICWKQiVjWyVKbSU/eSU3fiU1fSUydyUzbSUzYCUzTyU3OyVDMiVSLiVp\nNiV8OCWPNCWjMyWzISXFCyXZ8CTm1STzsiT/jjQQYDQfJDQy3TNFmDNUXjNpPTOCLzOWKzOoLjO1\nLjO6KzO4IjO6GTO7DDPCBzPGAjPPAjPTADPb/DLd+DLa9jLe7zLa7jLb6jLd5TLd5zLh4zLj4zLq\n3zLt4TLs3zLs2DLv1jLs0zLtzDLvzTLwyTLzyzL1xzL8xzL+xkIGxkIIxUINw0IOw0IRwkITwEIT\nvUIVvEIeukIjukIpt0IsvUIzvkI6vEI7vUI+vkI7v0I8ukI7uEI5sUI8rEI9p0I+o0JCoUJHnEJO\nlUJVh0JZgEJVc0JaZUJZWEJdTEJkQ0JnPkJqOkJzNUJxNEJ0M0JvMkJqMUJnM0JkNUJhN0JfN0Jb\nPkJZREJXTEJRU0JQV0JGXUJBZkI5bUIwcUIpfEIfiEIXk0IOnkIKrEIGujL+xTL60TLx1zLr3jLk\n5DLe6DLU7jLS9jLM+jLJ/zLFBTPICjPFCjPGETPEETPDETPBDjPADDO6CTO5CjO2DDO4CzO5DTO7\nDjO7FTPAFDPAEzO+DjPBEjO9EDO8DzO7DjO7DjO5DjO8DzO8EzO/ETPBGDPCFTPBFzPAFjO/FjO+\nFTO5FTO4FzO5FTO7GTO9GzO9GDPAGjPDHDPBGTO+GTO9GjO/HDO5GzO9GTO5GDO8HTO/HTO/IDPB\nHzPAHjO+HzO/HjO4HTO3GzO3GjO4GzO1HTO2HzO6IDO7JDO+JTO9JDO8JDO6IjO4IDO5HTOzHTOz\nHTOxHzOzHzO1JTO1IjO5JTO3IDO0HDOzITOyHjOyJDOwIDOvHjOvHjOyIDOzIjO0JDO1JjO0JDO2\nJTO0JTOxJDOxHzOsIDOvHjOtITOuIzOwJDOwJzOyKTOyJzOsJjOwJzOtJjOpJDOrJjOrJTOrJDOw\nKDOvKDOwJzOwKjOyKDOyJzOtKTOsKjOvKDOrJjOqJzOpKDOrKTOrKjOuKzOvLTOtLjOvLjOtLDOs\nKzOsKTOqJzOqJzOqKTOqKDOuKTOwKTOyLDOyLDOwLjOwLTOtLDOsKjOpKTOoKzOmKjOpKjOoLTOs\nLjOuLjOqLzOuLTOuLTOrLDOqLDOrKzOmKjOqKjOnKTOsKzOsLjOuMDOsMDOsLzOqLjOnLTOmKjOh\nLDOkKDOjKDOiKjOjKzOqLTOrMTOrMDOsLzOqMTOrLjOlLTOiLDOhLTOiKzOjLjOlKzOmLTOkMTOp\nLzOoLzOoMTOkMDOkMDOfLzOdLzOeMDOjLzOmMzOqNjOrNzOtNDOqNTOuMzOoMjOlLjOiLTOjKzOl\nLzOnNDOmMTOpMzOsNTOqMjOmNzOqNDOmMzOmMjOhMjOiMDOjMTOpMTOnNTOpMjOvODOtOTOsOTOs\nNzOnNjOnMTOlMDOmLzOiMTOmMjOlNjOnNTOrODOrODOoNzOpNjOnNDOmNDOlMTOiLjOjLzOmLjOo\nLzOqMjOqNjOuODOtNjOrNjOoNTOlMzOkLzOiLzOkMDOkNDOmNTOoNTOoNjOmNjOqODOnOTOmNjOm\nNTOmNDOkMzOnNDOlNTOqNjOoOzOsPDOrOzOtOjOrOTOmNTOoNTOmNDOiNjOjNTOnOjOkOzOoPjOo\nQjOpRjOrRjOtSTOsSzOsTTOwUTOxVDOyUzO3WjO6XzO5ZDO+bDO+dDO8ezO7gjO1gzOufTOqeTOj\nczOedDOjdzOfdjOfczOkcDOkZjOiXDOkTzOkQTOgOTOgNDOfNTOdNDOeNDOfNTOfOzOfPDOeODOh\nOTOgNDOdMTOdMjOXMTOWMjOXMjOYMTObNjOcODOgOjOjOTOjOTOgNTOdMzOcLDObJjOfKDOkLzOs\nPzO6YDPGjTPKyjPEETS1WzSXnDRvzjQ+5TQQ5CTsxiTciSTXMCTixCPtaTMDMDMWITMqMTM9SDNM\nXTNeZjNnYjNyUjOBSTOKPDOVODOZNzOeNzOfNzOgNTOjNDOfMDOeMjOhMDOlLDOnLzOrLTOuLzOt\nLjOwLzOuMjOtMzOrLzOqLTOnKzOpKjOnLDOoLTOsLTOsLjOtLzOuMzOsLzOuKzOqKzOrLDOpKjOp\nKDOuKjOrLDOuLDOvLTOwMTOxMzOxMjOzMzOtMDOrMTOrLzOrMDOsMzOqMzOsNzOuNjOuOTOyOjOx\nOzOzPTOvOzOvOzOwOzOwOjOwPjOwQDO0QjO1STO3SjO6SjO6TzO6TzO4TzO6UTO5UzO4VDO3VjO2\nWTO5YTO9YzPBZzPAazPCcDPDcjPBdTO9djPAeTO5fDO/fjO9hDO7hDPBjTO/kzPBkzO+lTO+mDO7\nmTO0mjO0mzOynTOynzOyojOxpDOypTOzpjO2pDO1oDOwnDOulzOvkjOojjOoiTOphTOsgjOtfjOv\neTOudTOwdDOvbDOrZzOrZDOqXjOnXjOnWTOqWDOrVjOsVjOsWDOuWTOuWDOsVjOtVTOrUTOqTTOk\nSjOmSTOjSTOjSzOnTjOpUjOpUDOqUDOpUTOpTzOpTjOnUDOnTTOlTDOmTTOnTzOoUjOoVDOmVjOr\nWDOoVjOnUzOjVjOkVDOeVTOfVDOfVDOgUjOiVjOkVTOkVzOnWDOmUzOoVDOlVTOkVjOhVTOiUTOi\nUTOhUTOiVDOlVzOqWDOoWTOqVTOmUzOiUTOfTjOgTDOeTjOfTTOeTjOjTDOmTTOoUDOoVDOoTzOp\nTzOjTDOkSzOhSDOfRzOfRzOhSjOjRzOlRjOnSDOpRjOmSjOkRjOgSDOeQzOhQTOeQzOeQTOfQjOe\nQjOiRDOkSDOjSTOjRzOlRDOhQzOeQTObQDOaQjOZQTOaQTOcQzOeQTOfQjOhRDOgRTOaRDOaQjOZ\nQDOWQDOXPzOZQDOaPzOfQzOgSTOgRjOhRTOhQzOfRjOdQTOZQzObQzOaQTObRTOYQjOcQzOeRTOb\nRzOgSDOdSDOfSjOdSTOdSDOcSTObSzOcTjOiVjOnWjOoXjOqYjOtZjOsZzOyaDOwbTOwbzOvcjOw\nejOwgTOuiDOtizOrjDOnijOniTOkhjOehTOYhTOZhDOVfjOXdzOXbjOVZzOVXTOWUzOYTTOZSDOc\nRDObQzOYQDOUQDOSPzORPjOQPTOQPzOVQDOWQjOZQDOYQDOYQDOYQDOYPzOYPjOVPjOUPDOVPjOU\nPjOWPjOVQjOXRjOYQzOXRzOXRjOXQzOWQzOUPDOSNDOUMDOcNTOoQDO3VDO8dTPJoDPJ0zPAEjSt\nTzSSjzRwvzRG3zQe6iTz6STY2yTJuSTHgCTMLiTVyyPfcyPsNiP3JzMHLjMdTDMxZjNAcjNPdDNh\ncDNwZjN+VzOHSzOQSTOVRzOWRTOYQzOYQzOZRDOYRDOdRTOiRTOiRzOkRTOnQzOjQjOgQTOiPzOh\nPTOgODOeOzOgPDOlOzOmPjOnPzOsPzOsPTOrPDOpPjOoPjOkPDOlOjOlPzOnPjOnQDOoQzOpRDOs\nRDOpQzOrQzOpQjOoQDOjQDOkQDOiQjOlQzOkQzOoRjOpSjOuSjOuSjOvRzOuSjOnSDOlRTOoSDOp\nSTOqSzOnUDOrUjOvVDOxVjOvUzOuVTOuWTOpWDOnWzOrXjOrXTOsZDOuYzOzaTOzbTO3cjO2cjO1\nczOyeTOyejOufjOwfzOsgzOzhzOyijO1jzO2lTO3mjO4nDOynzOynzOtoTOuojOroTOoqDOqqzOz\nsDOysjO0tzOztzOxuTOwujOwujOpuDOotjOosjOnsTOnrjOqqzOrqDOtpjOwnjOsmjOukjOriTOp\nhDOnfTOmeDOjdDOmcTOoazOrazOuZzOxZTOsYjOrYDOmWjOnWDOkVjOkUjOfUDOfTjOhTTOjTjOl\nUjOmUTOkTjOiTzOgTzOhSjOgSDOfSTOgRzOjSDOnSjOnSjOtTDOoTDOoTDOmSTOnSDOjRzOiRjOk\nRzOiRzOfSTOlTDOiUDOjUDOoUzOmUzOjTjOjTjOhTDOfSDOhTDOhTjOgTjOhTjOkUTOkUDOnUTOk\nVDOkVDOiUDOgUDOfTDOdTTOeSDObSzOfTjOeUjOgUDOjUTOiTzOlTjOlSzOgSzOfTDOeSTOeSDOc\nSDOeSzOiSTOjSTOnTjOkRzOiRzOfRjOeRjOeRTObQzOYRTOdRzOcRjOhSDOfSDOkSjOkSjOiRjOh\nQzOeQTOcQDOcPzOYQTOcQDOdQzOgRDOfRTOgRDOhRDOfRjOdQzOfQTOYQTOZPzOZQjOZQTOdQjOg\nQDOiQzOiQjOiQTOiQzOhQTOdPzOdOzOaOjOaPzOcPzOdQDOeQTOlQDOiRDOgQzOhRDOgRDOgRjOf\nRDOeSDObSDOkTDOoTzOqWDOuWTOyXTO0YjOxYDOyYzOwajOvbTOxdjOvfjOsfjOrgDOlgDOhfzOi\ngDOdfjOcezObfDOZejOWcDOWbTOZYzOWWjOYTzOYRjObQzOcQDOdPTOcPTOYODOUNDOTNTOSNTOR\nNDORNTOTNjOTNjOXNjObNjOVNTOYNjOXNTOUMTOUMTOWMjOUMDOUMDOUMDOYNTOYNjOZNzOXOjOa\nOTOWODOVNjOTMDOSLzOXKTOUJTOdKTOpOTO1UjPAeDPGqjPB6zOyMzSWdjR0sDRK0zQZ3iT11CTa\ntiTNeyTRJyTdxSPraCP3KjMEEzMUHTMnNzM4UDNGXTNWYTNmWDNzTzOBQzOPOjOVNjOZMzOdNDOa\nMTOZMDOaLTOYLTOdLTOgLjOlLzOmLzOpMDOmLTOnLjOmLTOkKzOhKDOjKjOiKTOiLDOmKDOoKjOr\nKjOqKzOuKjOrKzOqLDOlKzOnKTOjJjOhKTOlKjOnKTOlLTOnMDOqMTOoLzOnLTOpLTOkLDOjLDOl\nKDOjLTOlLDOmMTOoNTOrNTOtODOuOTOtNzOoNjOoNTOkNjOkNzOkOzOkPTOqQDOmRDOoSTOsSjOr\nSzOoTDOnTTOnUDOnUDOoTjOpUDOpVjOtXTOsYzOvajOxbTOxcTOpczOqczOpdjOmdzOkejOgfDOg\ngjOigTOjijOikDOlkTOlljOnmDOlmDOjmjOimjOimjOhnDOhnjOhoDOlojOmozOlpDOmoDOlnTOm\nljOikzOhizOhhzOhgTOhfjOkejOocjOpcDOsazOvZTOrXTOuWDOqUzOqTDOpSDOmSDOoQzOnQzOo\nQDOpPTOsPTOsOjOrNzOoNzOnMjOlLzOjKzOfLDOgLzOiMTOkMjOmMDOoMjOoLjOnLDOmLDOmLDOl\nKjOlKjOkKzOlLDOmLzOlMTOmMjOqNTOnNjOoNTOnMDOkMDOhMjOgMTOiLjOhMzOgNjOjNDOpNzOq\nOTOrPDOnOjOnNzOkNjOkNTOiNzOiNTOiNjOjOTOiOzOmPTOpPTOpPzOnPzOhOTOiOTOhODOiNzOc\nNDOeNzOhNzOkODOnPTOoOzOnNzOpODOjNDOiNDOhMjOfNjOgNjOjNTOhNjOkODOlOTOlNjOlNzOj\nNTOfMjOfMzOfLzOcLDOeLjOcMDOhMDOmMjOnMTOlNTOnMjOjMTOmMDOiMTOgLjOeLDOcKTOdLDOc\nLjOgLzOhMDOlMjOiMjOiMTOdLzOfLjOfLDOcKzObKTOhLDOdLjOiMTOmMTOnNTOmNjOmOTOmOTOk\nOzOiOzOkPjOlQjOmQzOqRzOpSjOtTjOvUzO0VDOwWzOyXjOyZjOybDOvcDOrcjOpdTOjdDOkczOh\ncDOidTOfcjOhcDObaTOZYDOXWDOTTDORPzORNTOVLzOZMDOZLTOcLDOeLzOeLTOZLjOZKTOZJzOT\nKDOTKDOUKDOWKjOYKzObKTOaKjOZKDObJjOXJzOWJDOXJzORJDORIzOTJzOXKTOYLTOZKzOdLjOd\nLTOeLDOcJzOdIDOhIDOkJjOtOjO6WTPCjTPDzTO5HTSjazR9rTRN1TQZ6STt3iTPtCTGaSTK/SPW\njSPqOCP/DjMUDjMtJzNCQTNUVTNeWjNpVTN3RTN/OjOJMTOQLjOUJzOaLTOaLDOdMzOfMTOfLzOi\nLjOfLTOjJjOfJjOfJzOgJzOlKDOmKDOnKjOnLTOpKzOqKjOrLDOmKDOjJjOiJjOfJjOhJzOlKjOm\nKjOmLjOnLzOoLTOpKzOqKzOmMDOjLDOfLTOgLjOgKzOkMDOkMjOlNDOoMzOmNjOoOjOlOTOlOjOk\nOjOiOzOlPDOlPjOoQTOpRTOtRTOtSjOuSzOuSzOtTjOoTDOtSTOmSzOlUDOpVzOpXDOrXTOuZTOu\nZzOtazOtcjOubzOrdTOteTOpgDOsgzOqhzOrjjOukjOwljOumjOxnzOuojOsojOopjOopzOlrDOm\nqzOmrTOlrjOosTOnsTOotjOusDOqrjOmpjOjnzOmnDOlljOlizOmhTOmhDOsfjOrezOsczOvbDOs\nZzOrYDOqWjOoVjOkVDOjTzOiSjOkSzOnSTOmSDOnRjOrRjOoQTOlQDOmPjOnPTOiOzOiOTOfODOg\nPDOkOjOjPTOjQDOkPzOgPDOjOzOfOjOgOTOfPDOcOzOeOzOfPzOhQzOkQzOnRzOoRzOnRDOlQjOj\nQTOiQTOeRTOdQzOeQzOeRjOkSTOhSTOkSjOhSTOhSDOhRjOdRDObSDOaRzObRTObSTOcSzOfTTOh\nTzOhTjOgTDOlTDOeSzOfSzOfSTOZRjOZRzOcRjOXSTOaSDOeSTOeSDOeSTOfSDOdRzOcRjObRzOW\nQzOWQTOaQTOcQTOdRDOfSDOgSDOhQzOdQzOdRTObQzOZQjObPzOZQDOZPzOdQzOeQjOdRDOdRzOc\nQzOeQjObPjOcPzOZPjOXPjOXOjOZOjOaQDOdPTOdQzOgQjOgQjOgQDOfQTOaPzOYOjObPTOXPTOY\nPTOYQDOaQDObQzOaRDObRTOaRjObQzOWQzOVPzOUQjOXQDOWQTOYSDOeSzOeUDOkVDOmVzOlVjOl\nWTOkWjOmXTOjXDOjXTOkZDOmazOrbzOudzOygjOxhzOxijOpijOkiDOehDOagTOWezOUfzOVgDOY\nfzObfjOYcjOYaTOVXDOXUTOTRzOWQDOUOTOQNDORNjOTOjOXPjOYQDOYPjOZPTOZPTOZOjOWNjOW\nNjOVNTORMzOVNjOWNzOVNTOXOTOXOjOWPDOXOzOXOjOWOjOWOjOTOjOTOjOPOzOVOTOVOzOVOzOX\nOjObNjOeMTOgLjOnMTOwOzO7UDPFcjPLpjPB4zOyLTSbeDR2uDRK4jQY8STr8CTH2SSyqSSxWiS7\n9yPKjiPdRSPvIDMHJTMdOTM1VzNGaTNXazNoZTNwWzN8SjOHQDONOjOTOjOWPjObPTOdQjOcQDOe\nPzOfQTOfPjOfNzObNzOfNDOdNzOdODOiOTOkODOpOjOrOjOqNjOoOTOmNjOnNTOlNTOjMzOlNTOk\nODOmOjOoOTOtOjOsOjOtODOqOTOmNjOmMjOkMjOiNzOlNTOkOTOmOjOpPjOvQTOwQTOxQTOuQTOv\nPTOsPzOpPjOoPjOoPjOpRTOrRzOwSDOsRzOuRTOvRzOsSTOrSjOpSjOrSzOpTTOqTDOvUTOwVTO0\nWzO0XjO2YDO2YzO2ZTO1ZzOyZzOxZzOtazOxcDOzdTO1ejO3gTO3iDO4ijO3jTO3kDOxlDOylTOx\nmTOvmzOvoDOypDOzqTOzrDO3sDO2tDO2uTOxtjOwtzOrtjOrtTOqszOrsDOnrDOpqDOspDOuojOv\nmzOulTOxjTOvgjOtgDOudjOucTOtajOuaTOwZTOuZDOxYjOtXTOtWDOuVjOqTTOqSjOlRzOjRjOj\nRjOlRDOnRTOmSDOrSTOnRzOpRjOsRTOrRTOmRTOlQjOlPzOmPjOjPzOmQDOqQDOpRjOqRDOoRTOp\nRTOnRTOlQjOiQzOhQzOhRTOhRDOkRzOlRzOsSTOvSTOtSTOuSjOwRzOuSDOwQzO0QjO5SjO+UzPG\nYTPXdjPdkTPcrzPMyDO25TOYATR2IzRaSDQ+bzQinDQAyCTd8yS7FyWSOiVtVyVObiU2fCUqgyUk\nhCUfhSUefyUheCUlayUtWyUzTyVFRiVTQCVrQSV8QiWKOiWbMiWtICW/BCXR5iThxST4nDQLajQc\nJDQx1jNAiDNVUDNsKjN+HjOWGzOiHjOsJDOzIDO0GzO5EjO7CzPBBTPD/DLH9zLG8TLG7TLI6TLL\n6DLN5TLQ4zLU4jLY3TLa3TLc3DLe2zLf2TLe1TLf0DLezTLeyzLfyDLjyDLpyDLtxjL0xzL1xTL6\nxzL9xTL+xTL/wkIBwkIHwkIKv0IQvEIXv0Iev0Ihw0ImxUIqwEIpxkIqw0Ikv0IjuUIgsUIfr0Ij\nqkIkp0IrqEIxo0I2mEI5jUI/gkJAdEJDaUJEXEJHTkJORUJSP0JZOUJfOEJfMUJjLkJmMEJiLUJg\nKkJgKEJbJ0JXJUJWJkJSKkJTMUJQNkJOPEJJQ0JESUI+T0I1U0IvWkInaEIdc0IWgEIPjEIHmkIC\noDL7sjL4uzLqxDLlzDLb1TLW3TLO5TLH7DLD8jLB9jK+/DLAAjO+AjPABTO6CTO3CjO1CzOwCzOv\nDDOrBDOqCDOtDTOvDzOvDDOyDzOyDzOvEDOwDjOtDTOoDjOmDTOqCzOpEDOqDzOvETOuEjO0FjO1\nFjOzFTO0FjOvFDOuEjOuEzOuFDOsFTOuFTOuGTOxGzOxHjOzITOxIDOxHTOtHTOrGzOuHDOoHTOn\nGzOrHjOwHjOtHzO1ITO2IzOyITOvJTOsJTOrIjOsITOqIjOoITOnJDOoIDOqJTOtKDOwJzOvKDOq\nKDOqKTOmJzOkJDOjIzOiJjOiJDOlKDOlKTOpLDOpLjOnMTOmLzOqLTOmLDOiKjOeKzOhKDOhKDOj\nLDOjLzOmMTOkMDOmMDOlMDOkLzOiLDOiLjOhLzOfLzOgLjOhMjOgMTOmNTOlNTOmNDOiMzOhNDOe\nMjOfMjOcNDOZMzObMTOaNTOeNjOhNzOhOTOiODOeNjOhNjOgNTOeMzOeMjOcMzOeNTOfNjOhPDOh\nPTOjQDOjOzOgOzOeNzOcOTOYNjOYMjOYNzOXNjOZOTOdPTOhPzOfQDOhQTOgPjOfOjOdOzOcNzOd\nOzOYOzOaPjObPDOeQTOeQjOgQjOdQDObQTObPDOZPDOYOzOWOzOUOjOXPjObQDOcQDOcQzOiQjOg\nQjOfQjOgQDOaPzOZOjOZPTOYPjOWQDOYQDOZPzOfRjOhQzOdQjOaQTOaPzOZPzOVPTOUPTOXQTOX\nQTOZRDOaQTOiQjOdQjOgQzOaQjOcQTOZQDOWPzOVPjOVQDOVQDOYQTOYRTOaQzObRTOZRzOaRjOa\nRTOaQzOaQjOXPzOWPTOXQjObRTObQjOfRzOdSTOfRzOcRzObRjOcRjOXRTOYQzOSRTOSRTOWRDOY\nSDOeSzOdTTObSzOaSzOZSjOZSDOWRTOXQDOUQTOXRzOZSDOYSDOZSTOZSzOaTzOYTDOZTTOWSzOS\nSDOUSTOPRjOSSDOTSDOXSDOZSTOZTzOZTzOZTzOYSjOZRzOXRTOZSTOYSzOUSzOaTTOZTDObUDOc\nTzObTjOaUjOZTjOWSzOTSjOURjOPRjOTRzOUTTOVTjOYUjOdUzOaUjOcUTOaUTOYTzOWTjOWTTOT\nTzOWUTOZVjOcWzObXjOhZTOhZTOgZzOiZDOkZTOiazOhcDOjdjOlfTOnhzOrkTOrmDOtmDOpmDOi\nkzOakzOXjDOTjTOQjTOQjTORizORhzOQfzOSdzOYazOVXTOTWDORUDOSTjOPSjORSzOOTDONTTOO\nTTOPTjOSUDOUTzOUTzOSTjOQTTOQSTOKSjOMSDOMSjOLSzOOTzOSTDORSzOSTzORTTORRTOSPzOS\nPDOWQjOfUTOsbTO0lzO7zDO2DjSrVzSYnzR41zRP/zQjDSX8CCXf7iTPuyTMbSTSCSTepCPsWCP9\nODMQPDMhVDM1azNHejNTezNfdTNsZDN4WjOATzOISjOPRjOSSzOVTTOWTjOWTDOWTTOWSjOVRzOW\nRTOWQjOXQzOcRjOcRTOeRzOfSjOjSTOiRTOgRTOcRTOeQDOeOzOcQDOfQTOfQTOjRTOjRTOkRzOl\nRzOjRjOmQzOiQTOdPDOdPjOeQTOfQjOhRDOiRTOnRzOrSDOoRjOqSDOpRzOoQzOjRTOkRDOgRTOi\nSTOjSTOoTTOqTzOrUTOpUjOqUTOtVDOoUzOnUDOnUjOmVjOnVjOtXjOtXjOvZDOzZjOyZjO1aDO1\nZzOxajOwZzOtbDOrbjOvdTOxejOzfjO1hDO4hzO2iTO3jTOxjjOwjzOwkTOvkzOvlTOumTOxoDOy\noTO2ozO4qTO0qzO2rjOzrjOvrDOusDOtrzOotDOmuDOruzOqvDOqvTOswDOsvjOovjOmujOjtjOi\nsjOhrTOfpzOipjOkoTOpnzOnmjOqmDOmkzOkjDOihzOggjOdfjOadzObcjObbzOebzOcbjOfbjOk\nbTOgaTOgZTOfZDObYTOaXjOZXzObYDObYTOfXzOhYDOkYjOlZDOkYTOjYjOlYjOhYDOgYDOcXDOa\nXTOeYTOfYjOfZDOhZjOgZTOgZTOhZjOfZDOcYjOcYzOcYzOcYjOdZDOeZzOdZjOjaTOiaDOjZTOh\nZjOfZTOcYzOYYjOWYTOVXzOYYDOZYjOeZDOfZTOkZDOeYzOdYzOdYDOaXjOZWzOdWzObWDOdWzOd\nXjOdYDOeYjOfYTOhYDOdWjOfWDOaVjOaVzOYVjOXVzOXWDOXWDOdWzObXDOdWzOcWjOfVzOdUDOc\nUDOdUDOZTjObTjOaTTOdTDOgTjOeUjOhTzOhUjOeUjOfTjObTTOXSzOWTDOVSjOYTDOUSjOZTjOb\nUDOgUjOcUDOeUTOcTjObTzOaSTOaSzOYRzObSzObUDOcUDOeTzOfUTOgUDOeUDOeTjOYTDOZSjOW\nSDOVSDOYTTOaTjOZTzOaUTOcTjOfTjOdTzObUDOcTTOZTzOZTzOeTTObVjOdWjOfXzOhZDOkaDOp\najOrazOqbzOqcDOncDOqdDOpdjOnfTOwijOwkDOvmDOynTOumTOplTOljzOgjjOajzOXizOVjTOU\nijOWiTOXhzOYfjOYczOWaTOVXzOXVDOWTTOQTjOSSTOOTDORSTONTjOOSzOPTjOUTjOUSjOVRjOQ\nQzOMRDOKQzOJRDOJQzOJRzOLRzOPSTOPSjORSzOUSjOVSjORTDOSRjOKRjOPRDORPjOOPTOXPTOg\nRjOuVjO5dDPAnDPB2zO3HzSdazR6sDRP4jQfACXyAiXO9iS7zyS4jiTBMiTLxyPXcSPmOiP1KjMI\nPTMbVTMucDM/ezNUejNkcjN0ZjN/WzOHUjOMTjOSSzORSTOOSDORTDORSTOVSDOVSjOXTTObTTOe\nTDObSTOaSDOgRTObRDOaRTObRDOaQjObQjOfRjOeRjOgSzOhTDOkSzOhRzOgSDOeRjOcQzOeRDOb\nRDOaRTObSTOgSjOhSjOhTjOhTTOhTDOfSDOhSTOeRzOdSDOdRjOfRDOdTDOjUDOjUzOlVDOjVTOm\nVTOjVTOfVjOgVDOaVzOdUzOcWDOeXTOeXDOkYDOgZTOlZTOiaTOlZzOibTOhbDOibjOhcjOhczOj\nejOmezOnhDOqiTOpjzOokDOklDOllTOjlTOfmTOenDOjoTOlpzOnrjOqtDOtuDOrujOuvjOtuzOq\nvTOmwDOkvjOiwDOhvzOixTOgwjOkxDOmwjOivzOjuzOgsjOdrzObqTOdpTObnDOemTOclTOhjzOj\niTOjhjOmgTOkejOkczOebzOeajOcZTOaYzOZYTOZYDOfXjOfYDOhXDOdVzObWDOZVDOZTzOVUjOW\nUzOVTzOXUDOZUTObVTOdVDOgVjOeUjOdVDOdVTOZUzOVUzOZSjOYSzOWTTOaTzOaVjOcVTObWDOZ\nVzOdWjOXVDOaVDOYUTOVUjOYTjORUTOWVjOaVjOeWTOeWjOaWTOcWDOcWTOXVzOVVDOTVDOSTzOS\nUzOVVjOWVzOYVzOWWjOWWjOZWDOZVzOTVTOVUzOSUzOSUTOUUjOWVDOUWDOWWDOZWDOZWDOXVDOU\nUDOVTTOSTTOPTjOOTTONTDOOTjORUTOUUzOSUzOWUjOUTTOVTjORSzOOSzOOSjOSSTOSSzORTjOT\nTzOUUTOZUTOaUTOWSzOSTzORTTOPSjOPSzOOSjOMSjOMUDORUTOTUDOTTjOYTjOVSjOVSjOTSDOS\nSzOPSDOQSTOMSTORSzOSTjOUUTOVVTOXVzOXWTOXWzOYXDOZXTOaYDOYYTObZjOhaTOjbzOocTOq\nezOugjOuizOrizOnkDOijjOdizOWijOTijOQjDOSjzOPjTOPijOSgjOLdTOIaTOKXTOIUTOLSzOL\nRDOKQjOJRTONSDORRjOQSjOPSDOMRjOLRjOJQDOHQTOEPTOCPDOFQDOHQjOJQzOMQzOKRTOLRTOI\nRDOHQDOLPjOEQDOFPjOIPjODOzOGPTOMPjOJ";
var _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8atr__b64S4779 = "IHAD/ChOAAAVBcIU2gVSBVAFQAVDBcIU1AVUBQAA";
var _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__reprN6constrS3943 = "channel";
var _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__reprN6constrS3944 = "expected";
var _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__reprN6constrS3945 = "actual";
var _M0FPC15debug14print__contentN6recordS2218 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MPC16string6String4trimN6recordS979 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FPC15debug15compact__middleN6recordS2097 = new _M0TPC16string10StringView("", 0, 0);
var _M0FPC15debug15compact__middleN6recordS2098 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug15compact__middleN6recordS2099 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FPC15debug14compact__linesN6recordS2109 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug14compact__linesN6recordS2110 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug14compact__linesN6recordS2111 = new _M0TPC16string10StringView("", 0, 0);
var _M0FPC15debug14compact__linesN6recordS2112 = new _M0TPC16string10StringView("(", 0, 1);
var _M0FPC15debug14compact__linesN6recordS2113 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0IPC15float5FloatPB4Show10to__stringN6constrS1456 = 1;
var _M0FPC15debug19bracket__seq__linesN6recordS2161 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38ssyy661912moon__cardio3hrv18compute__geometricN5tupleS3206 = { _0: 0, _1: 0 };
var _M0FP38ssyy661912moon__cardio3hrv18compute__geometricN5tupleS3207 = { _0: 1, _1: 0 };
var _M0MPC16string10StringView4trimN6recordS972 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FPC28internal7strconv17parse__scientificN8exp__numS1609 = 0n;
var _M0MPC16string10StringView4findN6constrS657 = 0;
var _M0FPC28internal7strconv20parse__int64_2einnerN6recordS1743 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__fieldN6recordS4329 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__fieldN6recordS4330 = new _M0TPC16string10StringView("(", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__fieldN6recordS4331 = new _M0TPC16string10StringView(")", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__fieldN6recordS4355 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__fieldN6recordS4356 = new _M0TPC16string10StringView("(", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__fieldN6recordS4357 = new _M0TPC16string10StringView(")", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb20parse__format__fieldN6recordS4304 = new _M0TPC16string10StringView("+", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb20parse__format__fieldN6recordS4305 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb20parse__format__fieldN6recordS4306 = new _M0TPC16string10StringView("x", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4398 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4399 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4400 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4401 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4836 = 212;
var _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4837 = new _M0DTPC16option6OptionGdE4Some(200);
var _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4838 = 1024;
var _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4839 = new _M0DTPC16option6OptionGdE4Some(50);
var _M0FP38ssyy661912moon__cardio3web17parse__rr__tokensN6recordS4963 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP38ssyy661912moon__cardio3web17parse__rr__tokensN6recordS4964 = new _M0TPC16string10StringView("#", 0, 1);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP38ssyy661912moon__cardio3dsp6BiquadE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP38ssyy661912moon__cardio3dsp6BiquadE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP38ssyy661912moon__cardio3dsp6BiquadE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGuE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_0(_p.self, "()");
}
function _M0MPB13StringBuilder13write__objectGbE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGbE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP38ssyy661912moon__cardio3dsp6BiquadE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP38ssyy661912moon__cardio3dsp6BiquadE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS378(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS378((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS378((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string10StringView21clamped__view_2einner(self, start, end) {
  const len = self.end - self.start | 0;
  const str = self.str;
  const base = self.start;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = str.charCodeAt(base + start | 0);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = str.charCodeAt((base + start | 0) - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = str.charCodeAt(base + _e | 0);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = str.charCodeAt((base + _e | 0) - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
}
function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i) {
  const logger = _env._1;
  const self = _env._0;
  if (i > seg) {
    logger.method_table.method_2(logger.self, _M0MPC16string10StringView21clamped__view_2einner(self, seg, i));
    return;
  } else {
    return;
  }
}
function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
  }
  const len = self.end - self.start | 0;
  const _env = { _0: self, _1: logger };
  let _tmp = 0;
  let _tmp$2 = 0;
  _L: while (true) {
    const i = _tmp;
    const seg = _tmp$2;
    if (i >= len) {
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i);
      break;
    }
    const code = self.str.charCodeAt(self.start + i | 0);
    let c;
    _L$2: {
      switch (code) {
        case 34: {
          c = code;
          break _L$2;
        }
        case 92: {
          c = code;
          break _L$2;
        }
        case 10: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\n");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 13: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\r");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 8: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\b");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 9: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\t");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        default: {
          if (code < 32) {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\u{");
            logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
            logger.method_table.method_0(logger.self, "}");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          } else {
            _tmp = i + 1 | 0;
            continue _L;
          }
        }
      }
    }
    _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS392(_env, seg, i);
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, c);
    _tmp = i + 1 | 0;
    _tmp$2 = i + 1 | 0;
    continue;
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
    return;
  } else {
    return;
  }
}
function _M0MPC16string6String14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGbE(self, logger) {
  logger.method_table.method_0(logger.self, self ? "true" : "false");
}
function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS448GRPC16string10StringViewE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS447GRPC16string10StringViewE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS456GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS455GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC14uint4UInt18to__string_2einner(self, radix) {
  return _M0FPB20uint__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRPC16string10StringViewE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS475GRPC16string10StringViewE;
  }
  return new _M0TPB4IterGRPC16string10StringViewE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS481GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS657;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string10StringView13strip__suffix(self, suffix) {
  const self_len = self.end - self.start | 0;
  const suffix_len = suffix.end - suffix.start | 0;
  return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
}
function _M0MPC16string6String13strip__suffix(self, suffix) {
  return _M0MPC16string10StringView13strip__suffix(new _M0TPC16string10StringView(self, 0, self.length), suffix);
}
function _M0MPC16string10StringView13strip__prefix(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
}
function _M0MPC15array5Array13Array_2einnerGyE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGyE(new Uint8Array([]), 0) : new _M0TPB5ArrayGyE(new Uint8Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGiE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGiE([], 0) : new _M0TPB5ArrayGiE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGdE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGdE([], 0) : new _M0TPB5ArrayGdE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGyE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP38ssyy661912moon__cardio3dsp6BiquadE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGyE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = new Uint8Array([]);
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP38ssyy661912moon__cardio3dsp6BiquadE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP38ssyy661912moon__cardio3dsp6BiquadE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGyE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGyE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGyE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP38ssyy661912moon__cardio3dsp6BiquadE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP38ssyy661912moon__cardio3dsp6BiquadE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP38ssyy661912moon__cardio3dsp6BiquadE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGyE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGyE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP38ssyy661912moon__cardio3dsp6BiquadE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC16string10StringView9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.end - self.start | 0);
  const _bind = self.str;
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS972;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS979;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string10StringView11split__once(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return { _0: _M0MPC16string10StringView12unsafe__view(self, 0, _index), _1: _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0) };
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGRPC16string10StringViewE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_one);
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_first);
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(part)}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGsE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGsE(self) {
  return _M0MPC15array9ArrayView4iterGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len));
}
function _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(len) {
  return new _M0TPB5ArrayGRPB5ArrayGdEE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGdE(len) {
  return new _M0TPB5ArrayGdE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGbE(len) {
  return new _M0TPB5ArrayGbE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(self, separator) {
  return _M0FPB19join__string__viewsGRPC16string10StringViewE(self, separator);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGsE(_M0MPB18UninitializedArray23make__and__blit_2einnerGRP38ssyy661912moon__cardio3dsp6BiquadE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double4ceil(_tmp) {
  return Math.ceil(_tmp);
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0MPC16double6Double5round(_tmp) {
  return Math.round(_tmp);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0FPB7printlnGsE(input) {
  console.log(input);
}
function _M0MPC14char4Char7to__hex(char) {
  const code = char;
  return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
}
function _M0MPC14char4Char11is__control(self) {
  return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
}
function _M0MPC14char4Char13is__printable(self) {
  if (_M0MPC14char4Char11is__control(self)) {
    return false;
  }
  const self$2 = self;
  _L: {
    _L$2: {
      if (self$2 >= 57344 && self$2 <= 63743) {
        break _L$2;
      } else {
        if (self$2 >= 983040 && self$2 <= 1048573) {
          break _L$2;
        } else {
          if (self$2 >= 1048576 && self$2 <= 1114109) {
            break _L$2;
          }
        }
      }
      break _L;
    }
    return false;
  }
  _L$2: {
    _L$3: {
      if (self$2 === 173) {
        break _L$3;
      } else {
        if (self$2 >= 1536 && self$2 <= 1541) {
          break _L$3;
        } else {
          if (self$2 === 1564) {
            break _L$3;
          } else {
            if (self$2 === 1757) {
              break _L$3;
            } else {
              if (self$2 === 1807) {
                break _L$3;
              } else {
                if (self$2 >= 2192 && self$2 <= 2193) {
                  break _L$3;
                } else {
                  if (self$2 === 2274) {
                    break _L$3;
                  } else {
                    if (self$2 === 6158) {
                      break _L$3;
                    } else {
                      if (self$2 >= 8203 && self$2 <= 8207) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8234 && self$2 <= 8238) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8288 && self$2 <= 8292) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8294 && self$2 <= 8303) {
                              break _L$3;
                            } else {
                              if (self$2 === 65279) {
                                break _L$3;
                              } else {
                                if (self$2 >= 65529 && self$2 <= 65531) {
                                  break _L$3;
                                } else {
                                  if (self$2 === 69821) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69837) {
                                      break _L$3;
                                    } else {
                                      if (self$2 >= 78896 && self$2 <= 78911) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 113824 && self$2 <= 113827) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 119155 && self$2 <= 119162) {
                                            break _L$3;
                                          } else {
                                            if (self$2 === 917505) {
                                              break _L$3;
                                            } else {
                                              if (self$2 >= 917536 && self$2 <= 917631) {
                                                break _L$3;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$2;
    }
    return false;
  }
  if (55296 <= self$2 && self$2 <= 57343) {
    return false;
  }
  if (self$2 === 8232 || self$2 === 8233) {
    return false;
  }
  _L$3: {
    _L$4: {
      if (self$2 >= 64976 && self$2 <= 65007) {
        break _L$4;
      } else {
        if (self$2 >= 65534 && self$2 <= 65535) {
          break _L$4;
        } else {
          if (self$2 >= 131070 && self$2 <= 131071) {
            break _L$4;
          } else {
            if (self$2 >= 196606 && self$2 <= 196607) {
              break _L$4;
            } else {
              if (self$2 >= 262142 && self$2 <= 262143) {
                break _L$4;
              } else {
                if (self$2 >= 327678 && self$2 <= 327679) {
                  break _L$4;
                } else {
                  if (self$2 >= 393214 && self$2 <= 393215) {
                    break _L$4;
                  } else {
                    if (self$2 >= 458750 && self$2 <= 458751) {
                      break _L$4;
                    } else {
                      if (self$2 >= 524286 && self$2 <= 524287) {
                        break _L$4;
                      } else {
                        if (self$2 >= 589822 && self$2 <= 589823) {
                          break _L$4;
                        } else {
                          if (self$2 >= 655358 && self$2 <= 655359) {
                            break _L$4;
                          } else {
                            if (self$2 >= 720894 && self$2 <= 720895) {
                              break _L$4;
                            } else {
                              if (self$2 >= 786430 && self$2 <= 786431) {
                                break _L$4;
                              } else {
                                if (self$2 >= 851966 && self$2 <= 851967) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 917502 && self$2 <= 917503) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 983038 && self$2 <= 983039) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 1048574 && self$2 <= 1048575) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1114110 && self$2 <= 1114111) {
                                          break _L$4;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$3;
    }
    return false;
  }
  return true;
}
function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
  }
  _L: {
    _L$2: {
      if (self === 39) {
        break _L$2;
      } else {
        if (self === 92) {
          break _L$2;
        } else {
          if (self === 10) {
            logger.method_table.method_0(logger.self, "\\n");
          } else {
            if (self === 13) {
              logger.method_table.method_0(logger.self, "\\r");
            } else {
              if (self === 8) {
                logger.method_table.method_0(logger.self, "\\b");
              } else {
                if (self === 9) {
                  logger.method_table.method_0(logger.self, "\\t");
                } else {
                  if (self >= 32 && self <= 126) {
                    logger.method_table.method_3(logger.self, self);
                  } else {
                    if (!_M0MPC14char4Char13is__printable(self)) {
                      logger.method_table.method_0(logger.self, "\\u{");
                      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                      logger.method_table.method_0(logger.self, "}");
                    } else {
                      logger.method_table.method_3(logger.self, self);
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L;
    }
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, self);
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
    return;
  } else {
    return;
  }
}
function _M0MPC14char4Char14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC15bytes5Bytes11from__array(arr) {
  const len = arr.end - arr.start | 0;
  if (len === 0) {
    return $bytes_literal$0;
  }
  const result = _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(arr.buf, len, arr.start, 0, len);
  return result;
}
function _M0MPC15array12MutArrayView4swapGdE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGdE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGdE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array5Array6removeGiE(self, index) {
  if (index >= 0 && index < self.len) {
    const value = self.buf[index];
    _M0MPB18UninitializedArray12unsafe__blitGiE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
    const _p = self.len - 1 | 0;
    if (_p <= self.len) {
      self.len = _p;
    } else {
      $panic();
    }
    return value;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "index out of bounds: the len is from 0 to ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.len);
    const _p$2 = " but the index is ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
    return $panic(_string_builder.val);
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGdE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGdE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S1190GdE(_env, a, b) {
  const arr = _env._1;
  const swaps = _env._0;
  if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
    _M0MPC15array12MutArrayView4swapGdE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S1191GdE(_env, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S1190GdE(_env, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S1190GdE(_env, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S1190GdE(_env, a, b);
}
function _M0FPB20fixed__choose__pivotGdE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: swaps, _1: arr };
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S1191GdE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1191GdE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1191GdE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S1191GdE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGdE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGdE(arr, index) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && arr.buf[arr.start + child | 0] < arr.buf[arr.start + (child + 1 | 0) | 0] ? child + 1 | 0 : child;
      if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child$2 | 0]) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGdE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGdE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGdE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGdE(arr, 0, i);
      _M0FPB17fixed__sift__downGdE(_M0MPC15array12MutArrayView5sliceGdE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGdE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGdE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (arr.buf[arr.start + j | 0] < pivot) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGdE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGdE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGdE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGdE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGdE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGdE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGdE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGdE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGdE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2.$tag === 1) {
      const _Some = pred$2;
      const _p$2 = _Some._0;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGdE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGdE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGdE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGdE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]);
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGdE(right, new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]), limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGdE(self) {
  _M0FPB18fixed__quick__sortGdE(self, _M0DTPC16option6OptionGdE4None__, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGdE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGdE(new _M0TPB12MutArrayViewGdE(self.buf, 0, _bind));
}
function _M0MPC15array5Array12unsafe__blitGRP38ssyy661912moon__cardio3dsp7ComplexE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGRP38ssyy661912moon__cardio3dsp7ComplexE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGdE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGbE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGbE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array17reserve__capacityGsE(self, capacity) {
  if (_M0MPC15array5Array8capacityGRP38ssyy661912moon__cardio3dsp6BiquadE(self) >= capacity) {
    return undefined;
  }
  _M0MPC15array5Array14resize__bufferGRP38ssyy661912moon__cardio3dsp6BiquadE(self, capacity);
}
function _M0MPC15array5Array6appendGsE(self, other) {
  const src = other.buf;
  const src_offset = other.start;
  const append_len = other.end - other.start | 0;
  const old_len = self.len;
  const new_len = old_len + append_len | 0;
  if (new_len >= old_len) {
    if (new_len > self.buf.length) {
      _M0MPC15array5Array7reallocGRP38ssyy661912moon__cardio3dsp6BiquadE(self, new_len);
    }
    self.len = new_len;
    _M0MPB18UninitializedArray12unsafe__blitGRP38ssyy661912moon__cardio3dsp6BiquadE(self.buf, old_len, src, src_offset, append_len);
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array4copyGRP38ssyy661912moon__cardio3dsp7ComplexE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(len);
  _M0MPC15array5Array12unsafe__blitGRP38ssyy661912moon__cardio3dsp7ComplexE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4copyGdE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  _M0MPC15array5Array12unsafe__blitGdE(arr, 0, self, 0, len);
  return arr;
}
function _M0IPC15array5ArrayPB3Add3addGsE(self, other) {
  const len_self = self.len;
  const len_other = other.len;
  if (len_self === 0) {
    return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(other.buf, len_other, len_other, 0, 0);
  } else {
    const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(self.buf, len_self + len_other | 0, len_self, 0, 0);
    _M0MPB18UninitializedArray12unsafe__blitGRP38ssyy661912moon__cardio3dsp6BiquadE(result.buf, len_self, other.buf, 0, len_other);
    return result;
  }
}
function _M0MPC15array5Array10push__iterGsE(self, iter) {
  const _bind = iter.size_hint;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _n = _Some;
    _M0MPC15array5Array17reserve__capacityGsE(self, self.len + _n | 0);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGRPC16string10StringViewE(iter);
    if (_bind$2 === undefined) {
      return;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(self, _x);
      continue;
    }
  }
}
function _M0MPC15array5Array4joinGRPC16string10StringViewE(self, separator) {
  return _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(new _M0TPB9ArrayViewGRPC16string10StringViewE(self.buf, 0, self.len), separator);
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC15float35f2s__multiple__of__power__of__5__32(value, p) {
  let value$2 = value;
  let count = 0;
  while (true) {
    if (((value$2 >>> 0) % (5 >>> 0) | 0) === 0) {
      value$2 = (value$2 >>> 0) / (5 >>> 0) | 0;
      count = count + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count >= p;
}
function _M0FPC15float19f2s__mul__shift__32(m, factor, shift) {
  const factor_lo = BigInt.asUintN(64, factor & 4294967295n);
  const factor_hi = BigInt.asUintN(64, BigInt.asUintN(64, factor) >> BigInt(32 & 63));
  const m$2 = BigInt.asUintN(64, BigInt(m >>> 0));
  const bits0 = BigInt.asUintN(64, m$2 * factor_lo);
  const bits1 = BigInt.asUintN(64, m$2 * factor_hi);
  const sum = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits0) >> BigInt(32 & 63)) + bits1);
  return Number(BigInt.asUintN(32, BigInt.asUintN(64, BigInt.asUintN(64, sum) >> BigInt(shift - 32 & 63)))) | 0;
}
function _M0FPC15float30f2s__mul__pow5__inv__div__pow2(m, q, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, BigInt.asUintN(64, (q >>> 0 < _M0FPC15float25f2s__pow5__inv__split__hi.length ? _M0FPC15float25f2s__pow5__inv__split__hi[q] : $oob()) + 1n), j);
}
function _M0FPC15float25f2s__mul__pow5__div__pow2(m, i, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, i >>> 0 < _M0FPC15float20f2s__pow5__split__hi.length ? _M0FPC15float20f2s__pow5__split__hi[i] : $oob(), j);
}
function _M0FPC15float3f2d(ieee_mantissa, ieee_exponent) {
  const e2 = ieee_exponent === 0 ? -151 : ((ieee_exponent - 127 | 0) - 23 | 0) - 2 | 0;
  const m2 = ieee_exponent === 0 ? ieee_mantissa : 8388608 | ieee_mantissa;
  const even = (m2 & 1) === 0;
  const mv = Math.imul(4, m2) | 0;
  const mp = ((Math.imul(4, m2) | 0) >>> 0) + (2 >>> 0) | 0;
  const mm_shift = ieee_mantissa !== 0 || ieee_exponent >>> 0 <= 1 >>> 0 ? 1 : 0;
  const mm = ((((Math.imul(4, m2) | 0) >>> 0) - (1 >>> 0) | 0) >>> 0) - (mm_shift >>> 0) | 0;
  let vr = 0;
  let vp = 0;
  let vm = 0;
  let e10 = 0;
  let vm_is_trailing_zeros = false;
  let vr_is_trailing_zeros = false;
  let last_removed_digit = 0;
  if (e2 >= 0) {
    const q = Math.imul(e2, 78913) >> 18;
    e10 = q;
    const k = (61 + ((Math.imul(q, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
    const i = ((-e2 | 0) + q | 0) + k | 0;
    vr = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q, i);
    vp = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mp, q, i);
    vm = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mm, q, i);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _p = q - 1 | 0;
      const l = (61 + ((Math.imul(_p, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
      last_removed_digit = (_M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q - 1 | 0, (((-e2 | 0) + q | 0) - 1 | 0) + l | 0) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 9) {
      if (((mv >>> 0) % (5 >>> 0) | 0) === 0) {
        vr_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mv, q);
      } else {
        if (even) {
          vm_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mm, q);
        } else {
          if (_M0FPC15float35f2s__multiple__of__power__of__5__32(mp, q)) {
            vp = (vp >>> 0) - (1 >>> 0) | 0;
          }
        }
      }
    }
  } else {
    const _p = -e2 | 0;
    const q = Math.imul(_p, 732923) >> 20;
    e10 = q + e2 | 0;
    const i = (-e2 | 0) - q | 0;
    const k = ((Math.imul(i, 1217359) >> 19) + 1 | 0) - 61 | 0;
    let j = q - k | 0;
    vr = _M0FPC15float25f2s__mul__pow5__div__pow2(mv, i, j);
    vp = _M0FPC15float25f2s__mul__pow5__div__pow2(mp, i, j);
    vm = _M0FPC15float25f2s__mul__pow5__div__pow2(mm, i, j);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _tmp = q - 1 | 0;
      const _p$2 = i + 1 | 0;
      j = _tmp - (((Math.imul(_p$2, 1217359) >> 19) + 1 | 0) - 61 | 0) | 0;
      last_removed_digit = (_M0FPC15float25f2s__mul__pow5__div__pow2(mv, i + 1 | 0, j) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 1) {
      vr_is_trailing_zeros = true;
      if (even) {
        vm_is_trailing_zeros = mm_shift === 1;
      } else {
        vp = (vp >>> 0) - (1 >>> 0) | 0;
      }
    } else {
      if (q < 31) {
        const _p$2 = q - 1 | 0;
        vr_is_trailing_zeros = (mv & ((1 << _p$2 >>> 0) - (1 >>> 0) | 0)) === 0;
      }
    }
  }
  let removed = 0;
  let output;
  if (vm_is_trailing_zeros || vr_is_trailing_zeros) {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        vm_is_trailing_zeros = vm_is_trailing_zeros && ((vm >>> 0) - ((Math.imul((vm >>> 0) / (10 >>> 0) | 0, 10) | 0) >>> 0) | 0) === 0;
        vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (vm_is_trailing_zeros) {
      while (true) {
        if (((vm >>> 0) % (10 >>> 0) | 0) === 0) {
          vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    if (vr_is_trailing_zeros && (last_removed_digit === 5 && ((vr >>> 0) % (2 >>> 0) | 0) === 0)) {
      last_removed_digit = 4;
    }
    output = vr === vm && (!even || !vm_is_trailing_zeros) || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  } else {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    output = vr === vm || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  }
  return new _M0TPC15float17FloatingDecimal32(output, e10 + removed | 0);
}
function _M0IPC15float5FloatPB4Show10to__string(self) {
  const bits = $i32_reinterpret_f32(self);
  const ieee_mantissa = bits & 8388607;
  const ieee_exponent = bits >>> 23 & 255;
  if (ieee_exponent === 255 || ieee_exponent === 0 && ieee_mantissa === 0) {
    return String(self);
  }
  const decimal = _M0FPC15float3f2d(ieee_mantissa, ieee_exponent);
  let mantissa = decimal.mantissa;
  let exponent = decimal.exponent;
  while (true) {
    if (((mantissa >>> 0) % (10 >>> 0) | 0) === 0) {
      mantissa = (mantissa >>> 0) / (10 >>> 0) | 0;
      exponent = exponent + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const digits = _M0MPC14uint4UInt18to__string_2einner(mantissa, 10);
  const length = digits.length;
  const exp = (exponent + length | 0) - 1 | 0;
  const builder = _M0MPB13StringBuilder21StringBuilder_2einner(16);
  if ((bits >>> 31 | 0) !== 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(builder, 45);
  }
  if (!(exp >= -6 && exp < 21)) {
    _M0IPB13StringBuilderPB6Logger11write__view(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, _M0IPC15float5FloatPB4Show10to__stringN6constrS1456));
    if (length > 1) {
      const _p = ".";
      builder.val = `${builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 1, undefined));
    }
    const _p = "e";
    builder.val = `${builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGcE(builder, exp < 0 ? 45 : 43);
    _M0MPB13StringBuilder13write__objectGiE(builder, exp < 0 ? -exp | 0 : exp);
  } else {
    if (exp < 0) {
      const _p = "0.";
      builder.val = `${builder.val}${_p}`;
      const _bind = (-exp | 0) - 1 | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      builder.val = `${builder.val}${digits}`;
    } else {
      if ((exp + 1 | 0) >= length) {
        builder.val = `${builder.val}${digits}`;
        const _bind = (exp + 1 | 0) - length | 0;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, exp + 1 | 0));
        const _p = ".";
        builder.val = `${builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, exp + 1 | 0, undefined));
      }
    }
  }
  return builder.val;
}
function _M0FPC16double5round(d) {
  return _M0MPC16double6Double5round(d);
}
function _M0FPC16double4ceil(d) {
  return _M0MPC16double6Double4ceil(d);
}
function _M0FPC16double5floor(d) {
  return _M0MPC16double6Double5floor(d);
}
function _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE() {
  return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv14base__err__str));
}
function _M0FPC28internal7strconv25check__and__consume__base(view, base) {
  if (base === 0) {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$3;
                    break _L$4;
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$4;
                    break _L$4;
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$5;
                    break _L$3;
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$6;
                    break _L$3;
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$7;
                    break _L$2;
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$8;
                    break _L$2;
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 10, _1: view, _2: false });
  } else {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$3;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$4;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$5;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$6;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$7;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$8;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return base >= 2 && base <= 36 ? new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: base, _1: view, _2: false }) : _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE();
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGlE() {
  return new _M0DTPC16result6ResultGlRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGiE() {
  return new _M0DTPC16result6ResultGiRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS1609, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_305 = 0;
  const _input_end_307 = rest$2.end - rest$2.start | 0;
  let _accept_state_308 = -1;
  let _match_end_309 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_305 + 2 | 0) < _input_end_307) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_330 < 79) {
              if (_next_char_330 < 74) {
                if (_next_char_330 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_330 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_330 > 104) {
                if (_next_char_330 < 110) {
                  if (_next_char_330 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_330 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_328 < 66) {
              if (_next_char_328 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_328 > 96) {
                if (_next_char_328 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_326 < 79) {
              if (_next_char_326 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_326 > 109) {
                if (_next_char_326 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_308 = 0;
            _match_end_309 = _cursor_305;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_324 < 79) {
            if (_next_char_324 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_324 > 109) {
              if (_next_char_324 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_322 < 71) {
            if (_next_char_322 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_322 > 101) {
              if (_next_char_322 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_305 < _input_end_307) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_320 < 74) {
              if (_next_char_320 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 104) {
                if (_next_char_320 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_305 + 3 | 0) < _input_end_307) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_316 < 74) {
                if (_next_char_316 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_316 > 104) {
                  if (_next_char_316 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_314 < 85) {
                if (_next_char_314 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_314 > 115) {
                  if (_next_char_314 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_312 < 90) {
                if (_next_char_312 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_312 > 120) {
                  if (_next_char_312 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_308 = 1;
    _match_end_309 = _cursor_305;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_308;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS1737;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv19overflow__threshold(base, neg) {
  if (!neg) {
    if (base === 10) {
      return 922337203685477581n;
    } else {
      if (base === 16) {
        return 576460752303423488n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775807n) / BigInt.asIntN(64, _tmp)) + 1n);
      }
    }
  } else {
    if (base === 10) {
      return 17524406870024074036n;
    } else {
      if (base === 16) {
        return 17870283321406128128n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775808n) / BigInt.asIntN(64, _tmp));
      }
    }
  }
}
function _M0FPC28internal7strconv20parse__int64_2einner(str, radix) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(str, _M0FPC28internal7strconv20parse__int64_2einnerN6recordS1743)) {
    let neg;
    let rest;
    _L: {
      let rest$2;
      _L$2: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          switch (_x) {
            case 43: {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = false;
              rest = _x$2;
              break _L;
            }
            case 45: {
              const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = true;
              rest = _x$3;
              break _L;
            }
            default: {
              rest$2 = str;
              break _L$2;
            }
          }
        } else {
          rest$2 = str;
          break _L$2;
        }
      }
      neg = false;
      rest = rest$2;
      break _L;
    }
    const _bind = _M0FPC28internal7strconv25check__and__consume__base(rest, radix);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    const _num_base = _bind$2._0;
    const _rest = _bind$2._1;
    const _allow_underscore = _bind$2._2;
    const overflow_threshold = _M0FPC28internal7strconv19overflow__threshold(_num_base, neg);
    let has_digit;
    if ((_rest.end - _rest.start | 0) >= 1) {
      const _x = _rest.str.charCodeAt(_rest.start);
      if (_x >= 48 && _x <= 57) {
        has_digit = true;
      } else {
        if (_x >= 97 && _x <= 122) {
          has_digit = true;
        } else {
          if (_x >= 65 && _x <= 90) {
            has_digit = true;
          } else {
            if ((_rest.end - _rest.start | 0) >= 2) {
              if (_x === 95) {
                const _x$2 = _rest.str.charCodeAt(_rest.start + 1 | 0);
                has_digit = _x$2 >= 48 && _x$2 <= 57 ? true : _x$2 >= 97 && _x$2 <= 122 ? true : _x$2 >= 65 && _x$2 <= 90;
              } else {
                has_digit = false;
              }
            } else {
              has_digit = false;
            }
          }
        }
      }
    } else {
      has_digit = false;
    }
    if (has_digit) {
      let _break_value;
      _L$2: {
        let _tmp = _rest;
        let _tmp$2 = 0n;
        let _tmp$3 = _allow_underscore;
        while (true) {
          const rest$2 = _tmp;
          const acc = _tmp$2;
          const allow_underscore = _tmp$3;
          let acc$2;
          let rest$3;
          let c;
          _L$3: {
            _L$4: {
              if ((rest$2.end - rest$2.start | 0) === 1) {
                const _x = rest$2.str.charCodeAt(rest$2.start);
                if (_x === 95) {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                } else {
                  const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                  const _tmp$4 = rest$2.str;
                  const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                  let _tmp$5;
                  if (_bind$3 === undefined) {
                    _tmp$5 = rest$2.end;
                  } else {
                    const _Some = _bind$3;
                    _tmp$5 = _Some;
                  }
                  const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                  acc$2 = acc;
                  rest$3 = _x$2;
                  c = _c;
                  break _L$4;
                }
              } else {
                if ((rest$2.end - rest$2.start | 0) >= 1) {
                  const _x = rest$2.str.charCodeAt(rest$2.start);
                  if (_x === 95) {
                    if (allow_underscore === false) {
                      const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _ok._0;
                      } else {
                        return _bind$3;
                      }
                    } else {
                      const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                      _tmp = _x$2;
                      _tmp$3 = false;
                      continue;
                    }
                  } else {
                    const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                    const _tmp$4 = rest$2.str;
                    const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                    let _tmp$5;
                    if (_bind$3 === undefined) {
                      _tmp$5 = rest$2.end;
                    } else {
                      const _Some = _bind$3;
                      _tmp$5 = _Some;
                    }
                    const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                    acc$2 = acc;
                    rest$3 = _x$2;
                    c = _c;
                    break _L$4;
                  }
                } else {
                  _break_value = acc;
                  break _L$2;
                }
              }
              break _L$3;
            }
            const c$2 = c;
            let d;
            if (c$2 >= 48 && c$2 <= 57) {
              d = c$2 - 48 | 0;
            } else {
              if (c$2 >= 97 && c$2 <= 122) {
                d = c$2 + -87 | 0;
              } else {
                if (c$2 >= 65 && c$2 <= 90) {
                  d = c$2 + -55 | 0;
                } else {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGiE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    d = _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            }
            if (d < _num_base) {
              if (neg) {
                if (BigInt.asIntN(64, acc$2) >= BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) - BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) <= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              } else {
                if (BigInt.asIntN(64, acc$2) < BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) + BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) >= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            } else {
              const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                return _bind$3;
              }
            }
          }
          continue;
        }
      }
      return new _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(_break_value);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv18parse__int_2einner(str, radix) {
  const _bind = _M0FPC28internal7strconv20parse__int64_2einner(str, radix);
  let n;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    n = _ok._0;
  } else {
    return _bind;
  }
  if (BigInt.asIntN(64, n) < BigInt.asIntN(64, 18446744071562067968n) || BigInt.asIntN(64, n) > BigInt.asIntN(64, 2147483647n)) {
    const _bind$2 = _M0FPC28internal7strconv10range__errGuE();
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
  }
  return new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(Number(BigInt.asIntN(32, n)) | 0);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_224 = 0;
      const _input_end_226 = rest.end - rest.start | 0;
      let _accept_state_227 = -1;
      let _match_end_228 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_224 + 1 | 0) < _input_end_226) {
          if (rest.str.charCodeAt(rest.start + _cursor_224 | 0) === 48) {
            _cursor_224 = _cursor_224 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_230 = rest.str.charCodeAt(rest.start + _cursor_224 | 0);
                  _cursor_224 = _cursor_224 + 1 | 0;
                  if (_next_char_230 < 89) {
                    if (_next_char_230 < 79) {
                      if (_next_char_230 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_230 > 79) {
                        if (_next_char_230 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_230 > 97) {
                      if (_next_char_230 < 112) {
                        if (_next_char_230 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_230 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_230 > 119) {
                          if (_next_char_230 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_227 = 2;
                _match_end_228 = _cursor_224;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_227 = 1;
              _match_end_228 = _cursor_224;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_227 = 0;
            _match_end_228 = _cursor_224;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_227;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_228, _input_end_226);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_228, _input_end_226);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_228, _input_end_226);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  const a_lo = BigInt.asUintN(64, a & 4294967295n);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, b & 4294967295n);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGlE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        if (_tmp$4 >>> 0 < _tmp$3.length) {
          _tmp$3[_tmp$4] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC15debug4Repr8children(self) {
  let value;
  _L: {
    _L$2: {
      switch (self.$tag) {
        case 0: {
          break _L$2;
        }
        case 1: {
          break _L$2;
        }
        case 2: {
          break _L$2;
        }
        case 3: {
          break _L$2;
        }
        case 4: {
          break _L$2;
        }
        case 5: {
          break _L$2;
        }
        case 6: {
          break _L$2;
        }
        case 15: {
          break _L$2;
        }
        case 17: {
          break _L$2;
        }
        case 7: {
          const _Tuple = self;
          const _xs = _Tuple._0;
          return _xs;
        }
        case 8: {
          const _Array = self;
          const _xs$2 = _Array._0;
          return _xs$2;
        }
        case 9: {
          const _Record = self;
          const _xs$3 = _Record._0;
          return _xs$3;
        }
        case 10: {
          const _Enum = self;
          const _xs$4 = _Enum._1;
          return _xs$4;
        }
        case 11: {
          const _Map = self;
          const _xs$5 = _Map._0;
          return _xs$5;
        }
        case 14: {
          const _Opaque = self;
          const _value = _Opaque._1;
          value = _value;
          break _L;
        }
        case 12: {
          const _RecordField = self;
          const _value$2 = _RecordField._1;
          value = _value$2;
          break _L;
        }
        case 13: {
          const _EnumLabeledArg = self;
          const _value$3 = _EnumLabeledArg._1;
          value = _value$3;
          break _L;
        }
        default: {
          const _MapEntry = self;
          const _key = _MapEntry._0;
          const _value$4 = _MapEntry._1;
          return new _M0TPB5ArrayGRPC15debug4ReprE([_key, _value$4], 2);
        }
      }
    }
    return new _M0TPB5ArrayGRPC15debug4ReprE([], 0);
  }
  return new _M0TPB5ArrayGRPC15debug4ReprE([value], 1);
}
function _M0MPC15debug4Repr14with__children(self, children) {
  _L: {
    switch (self.$tag) {
      case 0: {
        break _L;
      }
      case 1: {
        break _L;
      }
      case 2: {
        break _L;
      }
      case 3: {
        break _L;
      }
      case 4: {
        break _L;
      }
      case 5: {
        break _L;
      }
      case 6: {
        break _L;
      }
      case 15: {
        break _L;
      }
      case 17: {
        break _L;
      }
      case 7: {
        return new _M0DTPC15debug4Repr5Tuple(children);
      }
      case 8: {
        return new _M0DTPC15debug4Repr5Array(children);
      }
      case 9: {
        return new _M0DTPC15debug4Repr6Record(children);
      }
      case 10: {
        const _Enum = self;
        const _name = _Enum._0;
        return new _M0DTPC15debug4Repr4Enum(_name, children);
      }
      case 11: {
        return new _M0DTPC15debug4Repr3Map(children);
      }
      case 12: {
        const _RecordField = self;
        const _name$2 = _RecordField._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr11RecordField(_name$2, _value);
        } else {
          return new _M0DTPC15debug4Repr11RecordField(_name$2, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      case 13: {
        const _EnumLabeledArg = self;
        const _label = _EnumLabeledArg._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _value);
        } else {
          return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      case 16: {
        if (children.len === 2) {
          const _key = children.buf[0];
          const _value = children.buf[1];
          return new _M0DTPC15debug4Repr8MapEntry(_key, _value);
        } else {
          return new _M0DTPC15debug4Repr8MapEntry(_M0DTPC15debug4Repr7Omitted__, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      default: {
        const _Opaque = self;
        const _name$3 = _Opaque._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr6Opaque(_name$3, _value);
        } else {
          return new _M0DTPC15debug4Repr6Opaque(_name$3, _M0DTPC15debug4Repr7Omitted__);
        }
      }
    }
  }
  return self;
}
function _M0MPC15debug4Repr4ctor(name, args) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(args.len);
  const _p$2 = args.len;
  const _p$3 = args.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _p$5._0;
      const _p$7 = _p$5._1;
      let _p$8;
      if (_p$6 === undefined) {
        _p$8 = _p$7;
      } else {
        const _p$9 = _p$6;
        const _p$10 = _p$9;
        _p$8 = new _M0DTPC15debug4Repr14EnumLabeledArg(_p$10, _p$7);
      }
      _p.buf[_p$4] = _p$8;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC15debug4Repr4Enum(name, _p);
}
function _M0MPC15debug4Repr7shallow(self) {
  return _M0MPC15debug4Repr14with__children(self, new _M0TPB5ArrayGRPC15debug4ReprE([], 0));
}
function _M0IPC15debug13ContentParensPB3Add3add(self, other) {
  return new _M0TPC15debug13ContentParens(self.size + other.size | 0, _M0IPC15array5ArrayPB3Add3addGsE(self.lines, other.lines));
}
function _M0FPC15debug14empty__content() {
  return new _M0TPC15debug7Content(0, new _M0TPB5ArrayGsE([], 0), false);
}
function _M0FPC15debug8verbatim(x) {
  return new _M0TPC15debug13ContentParens(1, new _M0TPB5ArrayGsE([x], 1));
}
function _M0FPC15debug15content__parens(size, lines) {
  return new _M0TPC15debug13ContentParens(size, lines);
}
function _M0FPC15debug12leaf_2einner(x, needs_parens) {
  return new _M0TPC15debug7Content(1, new _M0TPB5ArrayGsE([x], 1), needs_parens);
}
function _M0FPC15debug11with__lines(r, f) {
  return new _M0TPC15debug13ContentParens(r.size, f(r.lines));
}
function _M0MPC15debug7Content20with__lines__content(r, f) {
  return new _M0TPC15debug7Content(r.size, f(r.lines), r.needs_parens);
}
function _M0FPC15debug15surround__lines(start, finish, lines) {
  if (lines.len === 0) {
    return new _M0TPB5ArrayGsE([`${start}${finish}`], 1);
  } else {
    if (lines.len === 1) {
      const _item = lines.buf[0];
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, start);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _item);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, finish);
      return new _M0TPB5ArrayGsE([_string_builder.val], 1);
    } else {
      const _first = lines.buf[0];
      const _bind = lines.len - 1 | 0;
      const _last = lines.buf[_bind];
      const _x = new _M0TPB9ArrayViewGsE(lines.buf, 1, lines.len - 1 | 0);
      const _self = new _M0TPB5ArrayGsE([], 0);
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, `${start}${_first}`);
      _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x));
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, `${_last}${finish}`);
      return _self;
    }
  }
}
function _M0FPC15debug8surround(start, finish, r) {
  return _M0FPC15debug11with__lines(r, (lines) => _M0FPC15debug15surround__lines(start, finish, lines));
}
function _M0MPC15debug7Content8no__wrap(c) {
  return new _M0TPC15debug13ContentParens(c.size, c.lines);
}
function _M0FPC15debug6parens(r) {
  return new _M0TPC15debug7Content(r.size, r.lines, true);
}
function _M0FPC15debug10no__parens(r) {
  return new _M0TPC15debug7Content(r.size, r.lines, false);
}
function _M0FPC15debug15compact__middle(middle) {
  const _acc = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  const _bind = middle.end - middle.start | 0;
  let parts;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const m = middle.buf[middle.start + _ | 0];
      const _bind$2 = _M0MPC16string6String4trim(m, undefined);
      if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(_bind$2, _M0FPC15debug15compact__middleN6recordS2097)) {
        _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_acc, _bind$2);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      parts = _acc;
      break;
    }
  }
  const joined0 = _M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug15compact__middleN6recordS2098);
  return _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__suffix(joined0, _M0FPC15debug15compact__middleN6recordS2099), new _M0TPC16string10StringView(joined0, 0, joined0.length));
}
function _M0FPC15debug14compact__lines(lines) {
  if (lines.len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  } else {
    if (lines.len === 1) {
      const _x = lines.buf[0];
      return new _M0TPB5ArrayGsE([_x], 1);
    } else {
      const _first = lines.buf[0];
      const _bind = lines.len - 1 | 0;
      const _last = lines.buf[_bind];
      const _bind$2 = lines.buf;
      const _bind$3 = lines.len - 1 | 0;
      const _x = new _M0TPB9ArrayViewGsE(_bind$2, 1, _bind$3);
      if (_first === "[" && _last === "]" || _first === "{" && _last === "}") {
        const joined = _M0FPC15debug15compact__middle(_x);
        if (_first === "{") {
          const s1 = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(joined, _M0FPC15debug14compact__linesN6recordS2109), joined);
          const inner = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__suffix(s1, _M0FPC15debug14compact__linesN6recordS2110), s1);
          if (_M0IPC16string10StringViewPB2Eq5equal(inner, _M0FPC15debug14compact__linesN6recordS2111)) {
            return new _M0TPB5ArrayGsE(["{}"], 1);
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "{ ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner);
            const _p$2 = " }";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0TPB5ArrayGsE([_string_builder.val], 1);
          }
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "[";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
          const _p$2 = "]";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0TPB5ArrayGsE([_string_builder.val], 1);
        }
      } else {
        if (_M0MPC16string6String11has__suffix(_first, _M0FPC15debug14compact__linesN6recordS2112) && _last === ")") {
          const joined = _M0FPC15debug15compact__middle(_x);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _last);
          return new _M0TPB5ArrayGsE([_string_builder.val], 1);
        } else {
          const parts = new _M0TPB5ArrayGRPC16string10StringViewE([new _M0TPC16string10StringView(_first, 0, _first.length)], 1);
          const _bind$4 = _bind$3 - 1 | 0;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind$4) {
              const m = _bind$2[1 + _ | 0];
              _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(parts, _M0MPC16string6String4trim(m, undefined));
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(parts, _M0MPC16string6String4trim(_last, undefined));
          return new _M0TPB5ArrayGsE([_M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug14compact__linesN6recordS2113)], 1);
        }
      }
    }
  }
}
function _M0MPC15debug7Content7compact(r) {
  return _M0MPC15debug7Content20with__lines__content(r, _M0FPC15debug14compact__lines);
}
function _M0FPC15debug6indent(prefix, r) {
  return _M0FPC15debug11with__lines(r, (lines) => {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(lines.len);
    const _p$2 = lines.len;
    const _p$3 = lines.buf;
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = `${prefix}${_p$5}`;
        _p.buf[_p$4] = _p$6;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p;
  });
}
function _M0FPC15debug14indent__spaces(n, r) {
  return _M0FPC15debug6indent(_M0MPC16string6String6repeat(" ", n), r);
}
function _M0FPC15debug21push__indented__items(out, indent_by, contents) {
  const _bind = contents.len;
  const _bind$2 = contents.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const item = _bind$2[_];
      const _p = new _M0TPB5ArrayGsE([], 0);
      const _p$2 = item.len;
      const _p$3 = item.buf;
      let item_lines;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = "";
          if (!(_p$5 === _p$6)) {
            _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_p, _p$5);
          }
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          item_lines = _p;
          break;
        }
      }
      if (item_lines.len === 0) {
      } else {
        if (item_lines.len === 1) {
          const _x = item_lines.buf[0];
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_x},`);
        } else {
          const _first = item_lines.buf[0];
          const _bind$3 = item_lines.len - 1 | 0;
          const _last = item_lines.buf[_bind$3];
          const _x_buf = item_lines.buf;
          const _x_end = item_lines.len - 1 | 0;
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_first}`);
          const _bind$4 = _x_end - 1 | 0;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$4) {
              const mid = _x_buf[1 + _$2 | 0];
              _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${mid}`);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_last},`);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPC15debug19bracket__seq__lines(open, close, indent_by, contents) {
  if (contents.len === 0) {
    return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
  } else {
    if (contents.len === 1) {
      const _item = contents.buf[0];
      if (_item.len > 1) {
        const lines = _M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines;
        if (!(lines.len === 0)) {
          const last_i = lines.len - 1 | 0;
          if (last_i < 0 || last_i >= lines.len) {
            $panic();
          }
          const _bind = `${lines.buf[last_i]},`;
          if (last_i < 0 || last_i >= lines.len) {
            $panic();
          }
          lines.buf[last_i] = _bind;
        }
        const _self = new _M0TPB5ArrayGsE([], 0);
        _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, open);
        _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(lines));
        _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, close);
        return _self;
      } else {
        const inner = _M0FPC15debug14compact__lines(_item);
        if (inner.len === 0) {
          return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
        } else {
          if (inner.len === 1) {
            const _x = inner.buf[0];
            if (open === "{" && close === "}") {
              const inner$2 = _M0MPC16string6String4trim(_x, undefined);
              if (_M0IPC16string10StringViewPB2Eq5equal(inner$2, _M0FPC15debug19bracket__seq__linesN6recordS2161)) {
                return new _M0TPB5ArrayGsE(["{}"], 1);
              } else {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "{ ";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner$2);
                const _p$2 = " }";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                return new _M0TPB5ArrayGsE([_string_builder.val], 1);
              }
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, open);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, _x);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, close);
              return new _M0TPB5ArrayGsE([_string_builder.val], 1);
            }
          } else {
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, open);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines));
            _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, close);
            return _self;
          }
        }
      }
    } else {
      const out = new _M0TPB5ArrayGsE([open], 1);
      _M0FPC15debug21push__indented__items(out, indent_by, contents);
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(out, close);
      return out;
    }
  }
}
function _M0FPC15debug17comma__seq__lines(begin, end, contents) {
  if (begin === "[" && end === "]") {
    return _M0FPC15debug19bracket__seq__lines("[", "]", 2, contents);
  } else {
    if (begin === "{" && end === "}") {
      return _M0FPC15debug19bracket__seq__lines("{", "}", 2, contents);
    } else {
      if (begin === "" && end === "") {
        let lines;
        if (contents.len === 0) {
          lines = new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
        } else {
          if (contents.len === 1) {
            const _item = contents.buf[0];
            lines = _M0FPC15debug15surround__lines(begin, end, _item);
          } else {
            const _first = contents.buf[0];
            const _bind = contents.len - 1 | 0;
            const _last = contents.buf[_bind];
            const _x_buf = contents.buf;
            const _x_end = contents.len - 1 | 0;
            const space = _M0MPC16string6String6repeat(" ", begin.length);
            const middle_lines = new _M0TPB5ArrayGsE([], 0);
            const _bind$2 = _x_end - 1 | 0;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$2) {
                const item = _x_buf[1 + _ | 0];
                const _bind$3 = _M0FPC15debug15surround__lines(space, ",", item);
                _M0MPC15array5Array6appendGsE(middle_lines, new _M0TPB9ArrayViewGsE(_bind$3.buf, 0, _bind$3.len));
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(begin, ",", _first)));
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(middle_lines));
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(space, end, _last)));
            lines = _self;
          }
        }
        const _p = new _M0TPB5ArrayGsE([], 0);
        const _p$2 = lines.len;
        const _p$3 = lines.buf;
        let _tmp = 0;
        while (true) {
          const _p$4 = _tmp;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = "";
            if (!(_p$5 === _p$6)) {
              _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_p, _p$5);
            }
            _tmp = _p$4 + 1 | 0;
            continue;
          } else {
            return _p;
          }
        }
      } else {
        if (contents.len === 0) {
          return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
        } else {
          if (contents.len === 1) {
            const _item = contents.buf[0];
            const _p = new _M0TPB5ArrayGsE([], 0);
            const _p$2 = _item.len;
            const _p$3 = _item.buf;
            let item_lines;
            let _tmp = 0;
            while (true) {
              const _p$4 = _tmp;
              if (_p$4 < _p$2) {
                const _p$5 = _p$3[_p$4];
                const _p$6 = "";
                if (!(_p$5 === _p$6)) {
                  _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_p, _p$5);
                }
                _tmp = _p$4 + 1 | 0;
                continue;
              } else {
                item_lines = _p;
                break;
              }
            }
            if (item_lines.len === 0) {
              return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
            } else {
              if (item_lines.len === 1) {
                const _x = item_lines.buf[0];
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, begin);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _x);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, end);
                return new _M0TPB5ArrayGsE([_string_builder.val], 1);
              } else {
                const _bind = item_lines.len - 1 | 0;
                const _last_line = item_lines.buf[_bind];
                const _x = new _M0TPB9ArrayViewGsE(item_lines.buf, 0, item_lines.len - 1 | 0);
                const _self = new _M0TPB5ArrayGsE([], 0);
                _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, begin);
                const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(_x.end - _x.start | 0);
                const _p$5 = _x.end - _x.start | 0;
                let _tmp$2 = 0;
                while (true) {
                  const _p$6 = _tmp$2;
                  if (_p$6 < _p$5) {
                    const _p$7 = _x.buf[_x.start + _p$6 | 0];
                    const _p$8 = `${_M0MPC16string6String6repeat(" ", 2)}${_p$7}`;
                    _p$4.buf[_p$6] = _p$8;
                    _tmp$2 = _p$6 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_p$4));
                _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, `${_M0MPC16string6String6repeat(" ", 2)}${_last_line},`);
                _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, end);
                return _self;
              }
            }
          } else {
            const out = new _M0TPB5ArrayGsE([begin], 1);
            _M0FPC15debug21push__indented__items(out, 2, contents);
            _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(out, end);
            return out;
          }
        }
      }
    }
  }
}
function _M0FPC15debug10comma__seq(begin, end, contents) {
  const _bind = contents.len;
  const _bind$2 = contents.buf;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp;
    const size = _tmp$2;
    if (_ < _bind) {
      const c = _bind$2[_];
      _tmp = _ + 1 | 0;
      _tmp$2 = size + c.size | 0;
      continue;
    } else {
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(contents.len);
      const _p$2 = contents.len;
      const _p$3 = contents.buf;
      let _tmp$3 = 0;
      while (true) {
        const _p$4 = _tmp$3;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = _p$5.lines;
          _p.buf[_p$4] = _p$6;
          _tmp$3 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0TPC15debug7Content(size, _M0FPC15debug17comma__seq__lines(begin, end, _p), false);
    }
  }
}
function _M0FPC15debug14print__content(r) {
  return _M0MPC15array5Array4joinGsE(r.lines, _M0FPC15debug14print__contentN6recordS2218);
}
function _M0FPC15debug14with__resizing(threshold, rendered_children) {
  if (threshold <= 0) {
    return rendered_children;
  } else {
    const compacted = _M0MPC15debug7Content7compact(rendered_children);
    const _p = compacted.lines;
    let _tmp;
    let _p$2;
    _L: {
      _L$2: {
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            if (!(_p$6.length <= threshold)) {
              _p$2 = false;
              break _L$2;
            }
            _tmp$2 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = true;
        break _L;
      }
      _tmp = _p$2;
    }
    if (_tmp) {
      return compacted;
    } else {
      return rendered_children;
    }
  }
}
function _M0MPC15debug4Repr17info__adds__depth(info) {
  let _tmp;
  switch (info.$tag) {
    case 12: {
      _tmp = true;
      break;
    }
    case 13: {
      _tmp = true;
      break;
    }
    case 16: {
      _tmp = true;
      break;
    }
    default: {
      _tmp = false;
    }
  }
  return !_tmp;
}
function _M0MPC15debug4Repr19prune__info_2einnerN2goS2225(replacement, d, node) {
  const children = _M0MPC15debug4Repr8children(node);
  if (d <= 0) {
    if (children.len === 0) {
      return node;
    } else {
      if (!_M0MPC15debug4Repr17info__adds__depth(node)) {
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
        const _p$2 = children.len;
        const _p$3 = children.buf;
        let _tmp = 0;
        while (true) {
          const _p$4 = _tmp;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS2225(replacement, d, _p$5);
            _p.buf[_p$4] = _p$6;
            _tmp = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0MPC15debug4Repr14with__children(node, _p);
      } else {
        return replacement;
      }
    }
  } else {
    if (children.len === 0) {
      return node;
    } else {
      const next_depth = _M0MPC15debug4Repr17info__adds__depth(node) ? d - 1 | 0 : d;
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
      const _p$2 = children.len;
      const _p$3 = children.buf;
      let _tmp = 0;
      while (true) {
        const _p$4 = _tmp;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS2225(replacement, next_depth, _p$5);
          _p.buf[_p$4] = _p$6;
          _tmp = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0MPC15debug4Repr14with__children(node, _p);
    }
  }
}
function _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth) {
  if (max_depth === undefined) {
    return self;
  } else {
    const _Some = max_depth;
    const _depth = _Some;
    return _M0MPC15debug4Repr19prune__info_2einnerN2goS2225(replacement, 1 > _depth ? 1 : _depth, self);
  }
}
function _M0MPC15debug4Repr11prune__info(self, replacement$46$opt, max_depth) {
  let replacement;
  if (replacement$46$opt === undefined) {
    replacement = _M0DTPC15debug4Repr7Omitted__;
  } else {
    const _Some = replacement$46$opt;
    replacement = _Some;
  }
  return _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth);
}
function _M0FPC15debug17is__unquoted__key(key) {
  const _target_227_end = key.length;
  let _cursor_228 = 0;
  let _accept_state_231 = -1;
  let _match_end_232 = -1;
  let _labelled_block_result;
  _L: {
    if (_cursor_228 < _target_227_end) {
      let _labelled_block_result$2;
      _L$2: {
        const _next_char_237 = key.charCodeAt(_cursor_228);
        _cursor_228 = _cursor_228 + 1 | 0;
        if (_next_char_237 < 96) {
          if (_next_char_237 < 95) {
            _labelled_block_result = undefined;
            break _L;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        } else {
          if (_next_char_237 > 96) {
            if (_next_char_237 < 123) {
              _labelled_block_result$2 = undefined;
              break _L$2;
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      }
      while (true) {
        if (_cursor_228 < _target_227_end) {
          let _labelled_block_result$3;
          _L$3: {
            const _next_char_235 = key.charCodeAt(_cursor_228);
            _cursor_228 = _cursor_228 + 1 | 0;
            if (_next_char_235 < 91) {
              if (_next_char_235 < 58) {
                if (_next_char_235 < 48) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_235 > 64) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              if (_next_char_235 > 94) {
                if (_next_char_235 < 97) {
                  if (_next_char_235 < 96) {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_235 > 122) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          }
          continue;
        } else {
          _accept_state_231 = 0;
          _match_end_232 = _cursor_228;
          _labelled_block_result = undefined;
          break _L;
        }
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_231;
  let _bind$2;
  if (_bind === 0) {
    _bind$2 = undefined;
  } else {
    _bind$2 = -1;
  }
  return !(_bind$2 === -1);
}
function _M0FPC15debug20pretty__print__label(name) {
  return _M0FPC15debug17is__unquoted__key(name) ? name : _M0MPC16string6String14escape_2einner(name, true);
}
function _M0MPC15debug4Repr13pretty__print(self, children) {
  switch (self.$tag) {
    case 0: {
      return _M0FPC15debug10comma__seq("(", ")", new _M0TPB5ArrayGRPC15debug13ContentParensE([], 0));
    }
    case 1: {
      const _Integer = self;
      const _s = _Integer._0;
      let _tmp;
      if (_s.length >= 1) {
        const _x = _s.charCodeAt(0);
        if (_x === 45) {
          _tmp = 1;
        } else {
          _tmp = 0;
        }
      } else {
        _tmp = 0;
      }
      return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp, new _M0TPB5ArrayGsE([_s], 1)));
    }
    case 2: {
      const _DoubleLit = self;
      const _x = _DoubleLit._0;
      const needs_parens = 1 / _x < 0;
      return _M0FPC15debug12leaf_2einner(String(_x), needs_parens);
    }
    case 3: {
      const _FloatLit = self;
      const _x$2 = _FloatLit._0;
      const needs_parens$2 = Math.fround(Math.fround(1) / _x$2) < Math.fround(0);
      return _M0FPC15debug12leaf_2einner(_M0IPC15float5FloatPB4Show10to__string(_x$2), needs_parens$2);
    }
    case 4: {
      const _BoolLit = self;
      const _x$3 = _BoolLit._0;
      return _M0FPC15debug12leaf_2einner(_x$3 ? "true" : "false", false);
    }
    case 5: {
      const _CharLit = self;
      const _x$4 = _CharLit._0;
      return _M0FPC15debug12leaf_2einner(_M0MPC14char4Char14escape_2einner(_x$4, true), false);
    }
    case 6: {
      const _StringLit = self;
      const _x$5 = _StringLit._0;
      return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_M0MPC16string6String14escape_2einner(_x$5, true)));
    }
    case 7: {
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
      const _p$2 = children.len;
      const _p$3 = children.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = _M0MPC15debug7Content8no__wrap(_p$5);
          _p.buf[_p$4] = _p$6;
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("(", ")", _p);
    }
    case 10: {
      const _Enum = self;
      const _name = _Enum._0;
      if (children.len === 0) {
        return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_name));
      } else {
        if (_name === "Tuple") {
          const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
          const _p$5 = children.len;
          const _p$6 = children.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$7 = _tmp$3;
            if (_p$7 < _p$5) {
              const _p$8 = _p$6[_p$7];
              const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
              _p$4.buf[_p$7] = _p$9;
              _tmp$3 = _p$7 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FPC15debug10comma__seq("(", ")", _p$4);
        } else {
          const _tmp$3 = `${_name}(`;
          const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
          const _p$5 = children.len;
          const _p$6 = children.buf;
          let _tmp$4 = 0;
          while (true) {
            const _p$7 = _tmp$4;
            if (_p$7 < _p$5) {
              const _p$8 = _p$6[_p$7];
              const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
              _p$4.buf[_p$7] = _p$9;
              _tmp$4 = _p$7 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FPC15debug10comma__seq(_tmp$3, ")", _p$4);
        }
      }
    }
    case 8: {
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
      const _p$5 = children.len;
      const _p$6 = children.buf;
      let _tmp$3 = 0;
      while (true) {
        const _p$7 = _tmp$3;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
          _p$4.buf[_p$7] = _p$9;
          _tmp$3 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("[", "]", _p$4);
    }
    case 9: {
      const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
      const _p$8 = children.len;
      const _p$9 = children.buf;
      let _tmp$4 = 0;
      while (true) {
        const _p$10 = _tmp$4;
        if (_p$10 < _p$8) {
          const _p$11 = _p$9[_p$10];
          const _p$12 = _M0MPC15debug7Content8no__wrap(_p$11);
          _p$7.buf[_p$10] = _p$12;
          _tmp$4 = _p$10 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("{", "}", _p$7);
    }
    case 14: {
      const _Opaque = self;
      const _name$2 = _Opaque._0;
      if (children.len === 0) {
        return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", _M0FPC15debug8verbatim(_name$2)));
      } else {
        const _tmp$5 = _M0FPC15debug8verbatim(`${_name$2}:`);
        const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
        const _p$11 = children.len;
        const _p$12 = children.buf;
        let _tmp$6 = 0;
        while (true) {
          const _p$13 = _tmp$6;
          if (_p$13 < _p$11) {
            const _p$14 = _p$12[_p$13];
            const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
            _p$10.buf[_p$13] = _p$15;
            _tmp$6 = _p$13 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const body = _M0IPC15debug13ContentParensPB3Add3add(_tmp$5, _M0FPC15debug6indent("  ", _M0MPC15debug7Content8no__wrap(_M0FPC15debug10comma__seq("", "", _p$10))));
        return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", body));
      }
    }
    case 15: {
      const _Literal = self;
      const _str = _Literal._0;
      return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_str));
    }
    case 11: {
      const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(children.len);
      const _p$11 = children.len;
      const _p$12 = children.buf;
      let _tmp$5 = 0;
      while (true) {
        const _p$13 = _tmp$5;
        if (_p$13 < _p$11) {
          const _p$14 = _p$12[_p$13];
          const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
          _p$10.buf[_p$13] = _p$15;
          _tmp$5 = _p$13 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("{", "}", _p$10);
    }
    case 16: {
      if (children.len === 2) {
        const _key = children.buf[0];
        const _val = children.buf[1];
        const k = _M0MPC15debug7Content8no__wrap(_key);
        const v = _M0MPC15debug7Content8no__wrap(_val);
        const _bind = v.lines;
        if (_bind.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind.buf, 1, _bind.len);
          const head = `${_M0FPC15debug14print__content(_M0FPC15debug8surround("", ": ", k))}${_first}`;
          const _tmp$6 = (1 + k.size | 0) + v.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, head);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$6, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    case 13: {
      const _EnumLabeledArg = self;
      const _name$3 = _EnumLabeledArg._0;
      if (children.len === 1) {
        const _val = children.buf[0];
        const _bind = _val.lines;
        if (_bind.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind.buf, 1, _bind.len);
          const _tmp$6 = 1 + _val.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _name$3);
          const _p$13 = "=";
          _string_builder.val = `${_string_builder.val}${_p$13}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, _string_builder.val);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$6, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    case 12: {
      const _RecordField = self;
      const _name$4 = _RecordField._0;
      if (children.len === 1) {
        const _val = children.buf[0];
        const label = _M0FPC15debug20pretty__print__label(_name$4);
        const v = _M0MPC15debug7Content8no__wrap(_val);
        const _bind = v.lines;
        if (_bind.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind.buf, 1, _bind.len);
          const _tmp$6 = 1 + v.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, label);
          const _p$13 = ": ";
          _string_builder.val = `${_string_builder.val}${_p$13}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(_self, _string_builder.val);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$6, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    default: {
      return _M0FPC15debug6parens(_M0FPC15debug8verbatim("..."));
    }
  }
}
function _M0MPC15debug4Repr12render__repr(self, threshold) {
  const label = _M0MPC15debug4Repr7shallow(self);
  const _p = _M0MPC15debug4Repr8children(self);
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0MPC15debug4Repr12render__repr(_p$6, threshold);
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const children = _p$2;
  return _M0FPC15debug14with__resizing(threshold, _M0MPC15debug4Repr13pretty__print(label, children));
}
function _M0FPC15debug14render__pruned(r, max_depth) {
  const info = _M0MPC15debug4Repr11prune__info(r, undefined, max_depth);
  return _M0FPC15debug14print__content(_M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(info, 70)));
}
function _M0FPC15debug6render(r, max_depth) {
  return _M0FPC15debug14render__pruned(r, _M0MPC16option6Option10unwrap__orGiE(max_depth, 16));
}
function _M0FPC15debug5debugGRP28ssyy661912moon__cardio11CardioErrorE(x) {
  _M0FPB7printlnGsE(_M0FPC15debug6render(_M0IP28ssyy661912moon__cardio11CardioErrorPC15debug5Debug8to__repr(x), undefined));
}
function _M0FPC15debug5debugGRP38ssyy661912moon__cardio3dsp8DspErrorE(x) {
  _M0FPB7printlnGsE(_M0FPC15debug6render(_M0IP38ssyy661912moon__cardio3dsp8DspErrorPC15debug5Debug8to__repr(x), undefined));
}
function _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(x) {
  _M0FPB7printlnGsE(_M0FPC15debug6render(_M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__repr(x), undefined));
}
function _M0IPC13int3IntPC15debug5Debug8to__repr(self) {
  const _p = _M0MPC13int3Int18to__string_2einner(self, 10);
  return new _M0DTPC15debug4Repr7Integer(_p);
}
function _M0IPC16string6StringPC15debug5Debug8to__repr(self) {
  return new _M0DTPC15debug4Repr9StringLit(self);
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math3tan(_tmp) {
  return Math.tan(_tmp);
}
function _M0FPC14math5atan2(_tmp, _tmp$2) {
  return Math.atan2(_tmp, _tmp$2);
}
function _M0FPC14math2ln(_tmp) {
  return Math.log(_tmp);
}
function _M0FPC14math5log10(_tmp) {
  return Math.log10(_tmp);
}
function _M0FPC14math3exp(_tmp) {
  return Math.exp(_tmp);
}
function _M0FPC14math4cbrt(_tmp) {
  return Math.cbrt(_tmp);
}
function _M0IP38ssyy661912moon__cardio3dsp8DspErrorPC15debug5Debug8to__repr(_x_656) {
  const _InvalidParameter = _x_656;
  const _$42$arg_657 = _InvalidParameter._0;
  return _M0MPC15debug4Repr4ctor("InvalidParameter", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_657) }], 1));
}
function _M0FP38ssyy661912moon__cardio3dsp10interp__at(f0, p0, f1, p1, f) {
  return Math.abs(f1 - f0) < 1e-015 ? p0 : p0 + (p1 - p0) * (f - f0) / (f1 - f0);
}
function _M0FP38ssyy661912moon__cardio3dsp11band__power(result, f_low, f_high) {
  const freqs = result.freqs_hz;
  const psd = result.psd;
  const n = freqs.len;
  if (n < 2 || f_high <= f_low) {
    return 0;
  }
  let area = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < (n - 1 | 0)) {
      _L: {
        if (i < 0 || i >= freqs.len) {
          $panic();
        }
        const a = freqs.buf[i];
        const _bind = i + 1 | 0;
        if (_bind < 0 || _bind >= freqs.len) {
          $panic();
        }
        const b = freqs.buf[_bind];
        if (b <= f_low || a >= f_high) {
          break _L;
        }
        const left = a < f_low ? f_low : a;
        const right = b > f_high ? f_high : b;
        if (right > left) {
          if (i < 0 || i >= psd.len) {
            $panic();
          }
          const _tmp$2 = psd.buf[i];
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= psd.len) {
            $panic();
          }
          const pl = _M0FP38ssyy661912moon__cardio3dsp10interp__at(a, _tmp$2, b, psd.buf[_bind$2], left);
          if (i < 0 || i >= psd.len) {
            $panic();
          }
          const _tmp$3 = psd.buf[i];
          const _bind$3 = i + 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= psd.len) {
            $panic();
          }
          const pr = _M0FP38ssyy661912moon__cardio3dsp10interp__at(a, _tmp$3, b, psd.buf[_bind$3], right);
          area = area + 0.5 * (pl + pr) * (right - left);
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return area;
}
function _M0FP38ssyy661912moon__cardio3dsp20next__power__of__two(n) {
  if (n <= 1) {
    return 1;
  }
  let p = 1;
  while (true) {
    if (p < n) {
      p = p << 1;
      continue;
    } else {
      break;
    }
  }
  return p;
}
function _M0FP38ssyy661912moon__cardio3dsp9fft__core(input, inverse) {
  const n = input.len;
  if (!(n > 0 && (n & (n - 1 | 0)) === 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "FFT length must be a power of two, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return new _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const a = _M0MPC15array5Array4copyGRP38ssyy661912moon__cardio3dsp7ComplexE(input);
  let j = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < n) {
      let bit = n >> 1;
      while (true) {
        if ((j & bit) !== 0) {
          j = j ^ bit;
          bit = bit >> 1;
          continue;
        } else {
          break;
        }
      }
      j = j ^ bit;
      if (i < j) {
        if (i < 0 || i >= a.len) {
          $panic();
        }
        const tmp = a.buf[i];
        const _bind = j;
        if (_bind < 0 || _bind >= a.len) {
          $panic();
        }
        const _bind$2 = a.buf[_bind];
        if (i < 0 || i >= a.len) {
          $panic();
        }
        a.buf[i] = _bind$2;
        const _bind$3 = j;
        if (_bind$3 < 0 || _bind$3 >= a.len) {
          $panic();
        }
        a.buf[_bind$3] = tmp;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sign = inverse ? 1 : -1;
  let len = 2;
  while (true) {
    if (len <= n) {
      const half = len >> 1;
      const ang = sign * 2 * 3.1415926535897931 / (len + 0);
      const wlen_re = _M0FPC14math3cos(ang);
      const wlen_im = _M0FPC14math3sin(ang);
      let i = 0;
      while (true) {
        if (i < n) {
          let w_re = 1;
          let w_im = 0;
          let _tmp$2 = 0;
          while (true) {
            const k = _tmp$2;
            if (k < half) {
              const _bind = i + k | 0;
              if (_bind < 0 || _bind >= a.len) {
                $panic();
              }
              const u = a.buf[_bind];
              const _bind$2 = (i + k | 0) + half | 0;
              if (_bind$2 < 0 || _bind$2 >= a.len) {
                $panic();
              }
              const v = a.buf[_bind$2];
              const t_re = v.re * w_re - v.im * w_im;
              const t_im = v.re * w_im + v.im * w_re;
              const _bind$3 = i + k | 0;
              const _bind$4 = new _M0TP38ssyy661912moon__cardio3dsp7Complex(u.re + t_re, u.im + t_im);
              if (_bind$3 < 0 || _bind$3 >= a.len) {
                $panic();
              }
              a.buf[_bind$3] = _bind$4;
              const _bind$5 = (i + k | 0) + half | 0;
              const _bind$6 = new _M0TP38ssyy661912moon__cardio3dsp7Complex(u.re - t_re, u.im - t_im);
              if (_bind$5 < 0 || _bind$5 >= a.len) {
                $panic();
              }
              a.buf[_bind$5] = _bind$6;
              const next_re = w_re * wlen_re - w_im * wlen_im;
              const next_im = w_re * wlen_im + w_im * wlen_re;
              w_re = next_re;
              w_im = next_im;
              _tmp$2 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          i = i + len | 0;
          continue;
        } else {
          break;
        }
      }
      len = len << 1;
      continue;
    } else {
      break;
    }
  }
  if (inverse) {
    const inv_n = 1 / (n + 0);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < n) {
        if (i < 0 || i >= a.len) {
          $panic();
        }
        const _tmp$3 = a.buf[i].re * inv_n;
        if (i < 0 || i >= a.len) {
          $panic();
        }
        const _bind = new _M0TP38ssyy661912moon__cardio3dsp7Complex(_tmp$3, a.buf[i].im * inv_n);
        if (i < 0 || i >= a.len) {
          $panic();
        }
        a.buf[i] = _bind;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp7ComplexERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(a);
}
function _M0FP38ssyy661912moon__cardio3dsp11fft__radix2(input) {
  return _M0FP38ssyy661912moon__cardio3dsp9fft__core(input, false);
}
function _M0FP38ssyy661912moon__cardio3dsp12hann__window(n) {
  if (n <= 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  if (n === 1) {
    return new _M0TPB5ArrayGdE([1], 1);
  }
  const denom = (n - 1 | 0) + 0;
  if (n <= 0) {
    return new _M0TPB5ArrayGdE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGdE(n);
    let _tmp = 0;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < n) {
        const _p$3 = 0.5 * (1 - _M0FPC14math3cos(6.2831853071795862 * (_p$2 + 0) / denom));
        _p.buf[_p$2] = _p$3;
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p;
  }
}
function _M0MP38ssyy661912moon__cardio3dsp7Complex3new(re, im) {
  return new _M0TP38ssyy661912moon__cardio3dsp7Complex(re, im);
}
function _M0FP38ssyy661912moon__cardio3dsp18welch__psd_2einner(signal, fs, nperseg, nfft) {
  if (fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "sampling frequency must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const n = signal.len;
  if (n < 4) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "signal too short for Welch PSD: length ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const seg_len = nperseg > n ? n : nperseg < 4 ? 4 : nperseg;
  const overlap = seg_len / 2 | 0;
  const step = (seg_len - overlap | 0) > 0 ? seg_len - overlap | 0 : 1;
  const fft_len = _M0FP38ssyy661912moon__cardio3dsp20next__power__of__two(nfft > seg_len ? nfft : seg_len);
  const n_bins = (fft_len / 2 | 0) + 1 | 0;
  const win = _M0FP38ssyy661912moon__cardio3dsp12hann__window(seg_len);
  let win_norm_sq = 0;
  const _bind = win.len;
  const _bind$2 = win.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const w = _bind$2[_];
      win_norm_sq = win_norm_sq + w * w;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const scale = 1 / (fs * win_norm_sq);
  const accum = _M0MPC15array5Array4makeGdE(n_bins, 0);
  let seg_count = 0;
  let start = 0;
  while (true) {
    if ((start + seg_len | 0) <= n) {
      let seg_mean = 0;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < seg_len) {
          const _tmp$3 = seg_mean;
          const _bind$3 = start + i | 0;
          if (_bind$3 < 0 || _bind$3 >= signal.len) {
            $panic();
          }
          seg_mean = _tmp$3 + signal.buf[_bind$3];
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      seg_mean = seg_mean / (seg_len + 0);
      const buf = _M0MPC15array5Array4makeGRP38ssyy661912moon__cardio3dsp7ComplexE(fft_len, _M0MP38ssyy661912moon__cardio3dsp7Complex3new(0, 0));
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < seg_len) {
          const _bind$3 = start + i | 0;
          if (_bind$3 < 0 || _bind$3 >= signal.len) {
            $panic();
          }
          const _tmp$4 = signal.buf[_bind$3] - seg_mean;
          if (i < 0 || i >= win.len) {
            $panic();
          }
          const _bind$4 = _M0MP38ssyy661912moon__cardio3dsp7Complex3new(_tmp$4 * win.buf[i], 0);
          if (i < 0 || i >= buf.len) {
            $panic();
          }
          buf.buf[i] = _bind$4;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$3 = _M0FP38ssyy661912moon__cardio3dsp11fft__radix2(buf);
      let spec;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        spec = _ok._0;
      } else {
        return _bind$3;
      }
      let _tmp$4 = 0;
      while (true) {
        const k = _tmp$4;
        if (k < n_bins) {
          if (k < 0 || k >= spec.len) {
            $panic();
          }
          const _p = spec.buf[k];
          let p = (_p.re * _p.re + _p.im * _p.im) * scale;
          if (k > 0 && k < (n_bins - 1 | 0)) {
            p = p * 2;
          }
          if (k < 0 || k >= accum.len) {
            $panic();
          }
          const _bind$4 = accum.buf[k] + p;
          if (k < 0 || k >= accum.len) {
            $panic();
          }
          accum.buf[k] = _bind$4;
          _tmp$4 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      seg_count = seg_count + 1 | 0;
      start = start + step | 0;
      continue;
    } else {
      break;
    }
  }
  const inv_count = 1 / (seg_count + 0);
  const freqs = _M0MPC15array5Array13Array_2einnerGdE(n_bins);
  const psd = _M0MPC15array5Array13Array_2einnerGdE(n_bins);
  const df = fs / (fft_len + 0);
  let _tmp$2 = 0;
  while (true) {
    const k = _tmp$2;
    if (k < n_bins) {
      _M0MPC15array5Array4pushGdE(freqs, (k + 0) * df);
      if (k < 0 || k >= accum.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(psd, accum.buf[k] * inv_count);
      _tmp$2 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp9PsdResult(freqs, psd));
}
function _M0FP38ssyy661912moon__cardio3dsp16assess__ecg__sqi(signal, fs) {
  if (fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "sampling frequency must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const n = signal.len;
  if (n < 16) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter("assess_ecg_sqi requires at least 16 samples"));
  }
  let mean = 0;
  const _bind = signal.len;
  const _bind$2 = signal.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      mean = mean + x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  mean = mean / (n + 0);
  let m2 = 0;
  let m4 = 0;
  const r = _M0MPC16double6Double7to__int(_M0FPC16double5round(0.5 * fs));
  const min_flat_run = r < 4 ? 4 : r;
  let flat_samples = 0;
  let cur_run = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      if (i < 0 || i >= signal.len) {
        $panic();
      }
      const d = signal.buf[i] - mean;
      const d2 = d * d;
      m2 = m2 + d2;
      m4 = m4 + d2 * d2;
      if (i > 0) {
        if (i < 0 || i >= signal.len) {
          $panic();
        }
        const _tmp$3 = signal.buf[i];
        const _bind$3 = i - 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= signal.len) {
          $panic();
        }
        if (Math.abs(_tmp$3 - signal.buf[_bind$3]) < 1e-006) {
          cur_run = cur_run + 1 | 0;
        } else {
          if (cur_run >= min_flat_run) {
            flat_samples = flat_samples + cur_run | 0;
          }
          cur_run = 1;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (cur_run >= min_flat_run) {
    flat_samples = flat_samples + cur_run | 0;
  }
  const variance = m2 / (n + 0);
  const flatline_ratio = (flat_samples + 0) / (n + 0);
  if (variance < 1e-012 || flatline_ratio > 0.5) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp6EcgSqi(0, 0, 0, flatline_ratio, 2));
  }
  const kurtosis = m4 / (n + 0) / (variance * variance);
  const target_seg = _M0MPC16double6Double7to__int(_M0FPC16double5round(4 * fs));
  const nperseg = target_seg < n ? target_seg : n;
  const _bind$3 = _M0FP38ssyy661912moon__cardio3dsp18welch__psd_2einner(signal, fs, nperseg, _M0FP38ssyy661912moon__cardio3dsp20next__power__of__two(nperseg));
  let psd;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    psd = _ok._0;
  } else {
    return _bind$3;
  }
  const nyq = 0.5 * fs;
  const f40 = 40 < nyq ? 40 : nyq;
  const f15 = 15 < f40 ? 15 : f40;
  const p_0_40 = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, 0, f40);
  const p_1_40 = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, 1, f40);
  const p_5_40 = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, 5, f40);
  const p_5_15 = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, 5, f15);
  const bas_sqi = p_0_40 > 1e-015 ? p_1_40 / p_0_40 : 0;
  const p_sqi = p_5_40 > 1e-015 ? p_5_15 / p_5_40 : 0;
  const grade = flatline_ratio > 0.2 || (kurtosis < 3.5 || (bas_sqi < 0.45 || p_sqi < 0.25)) ? 2 : kurtosis >= 5 && (bas_sqi >= 0.75 && p_sqi >= 0.4) ? 0 : 1;
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6EcgSqiRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp6EcgSqi(kurtosis, p_sqi, bas_sqi, flatline_ratio, grade));
}
function _M0FP38ssyy661912moon__cardio3dsp18median__of__window(xs) {
  const copy = _M0MPC15array5Array4copyGdE(xs);
  _M0MPC15array5Array4sortGdE(copy);
  const n = copy.len;
  if (n === 0) {
    return 0;
  } else {
    if ((n & 1) === 1) {
      const _bind = n / 2 | 0;
      if (_bind < 0 || _bind >= copy.len) {
        $panic();
      }
      return copy.buf[_bind];
    } else {
      const _bind = (n / 2 | 0) - 1 | 0;
      if (_bind < 0 || _bind >= copy.len) {
        $panic();
      }
      const _tmp = copy.buf[_bind];
      const _bind$2 = n / 2 | 0;
      if (_bind$2 < 0 || _bind$2 >= copy.len) {
        $panic();
      }
      return 0.5 * (_tmp + copy.buf[_bind$2]);
    }
  }
}
function _M0FP38ssyy661912moon__cardio3dsp28clean__rr__intervals_2einner(rr_ms, min_rr_ms, max_rr_ms, max_rel_change, interpolate) {
  const n = rr_ms.len;
  if (n === 0) {
    return new _M0TP38ssyy661912moon__cardio3dsp9CleanedRr(new _M0TPB5ArrayGdE([], 0), new _M0TPB5ArrayGiE([], 0), 0);
  }
  const valid = _M0MPC15array5Array4makeGbE(n, true);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= rr_ms.len) {
        $panic();
      }
      const v = rr_ms.buf[i];
      if (v < min_rr_ms || (v > max_rr_ms || v !== v)) {
        if (i < 0 || i >= valid.len) {
          $panic();
        }
        valid.buf[i] = false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      _L: {
        if (i < 0 || i >= valid.len) {
          $panic();
        }
        if (!valid.buf[i]) {
          break _L;
        }
        const win = new _M0TPB5ArrayGdE([], 0);
        const lo = (i - 3 | 0) > 0 ? i - 3 | 0 : 0;
        const hi = (i + 3 | 0) < (n - 1 | 0) ? i + 3 | 0 : n - 1 | 0;
        let _tmp$3 = lo;
        while (true) {
          const j = _tmp$3;
          if (j <= hi) {
            let _tmp$4;
            if (j !== i) {
              if (j < 0 || j >= valid.len) {
                $panic();
              }
              _tmp$4 = valid.buf[j];
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              if (j < 0 || j >= rr_ms.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGdE(win, rr_ms.buf[j]);
            }
            _tmp$3 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (win.len >= 2) {
          const med = _M0FP38ssyy661912moon__cardio3dsp18median__of__window(win);
          let _tmp$4;
          if (med > 0) {
            if (i < 0 || i >= rr_ms.len) {
              $panic();
            }
            _tmp$4 = Math.abs(rr_ms.buf[i] - med) / med > max_rel_change;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            if (i < 0 || i >= valid.len) {
              $panic();
            }
            valid.buf[i] = false;
          }
        }
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rejected = new _M0TPB5ArrayGiE([], 0);
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < n) {
      if (i < 0 || i >= valid.len) {
        $panic();
      }
      if (!valid.buf[i]) {
        _M0MPC15array5Array4pushGiE(rejected, i);
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let nn_ms;
  if (!interpolate) {
    const kept = new _M0TPB5ArrayGdE([], 0);
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$4;
      if (i < n) {
        if (i < 0 || i >= valid.len) {
          $panic();
        }
        if (valid.buf[i]) {
          if (i < 0 || i >= rr_ms.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGdE(kept, rr_ms.buf[i]);
        }
        _tmp$4 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    nn_ms = kept;
  } else {
    const repaired = _M0MPC15array5Array4copyGdE(rr_ms);
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$4;
      if (i < n) {
        _L: {
          if (i < 0 || i >= valid.len) {
            $panic();
          }
          if (valid.buf[i]) {
            break _L;
          }
          let left = i - 1 | 0;
          while (true) {
            let _tmp$5;
            if (left >= 0) {
              const _bind = left;
              if (_bind < 0 || _bind >= valid.len) {
                $panic();
              }
              _tmp$5 = !valid.buf[_bind];
            } else {
              _tmp$5 = false;
            }
            if (_tmp$5) {
              left = left - 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let right = i + 1 | 0;
          while (true) {
            let _tmp$5;
            if (right < n) {
              const _bind = right;
              if (_bind < 0 || _bind >= valid.len) {
                $panic();
              }
              _tmp$5 = !valid.buf[_bind];
            } else {
              _tmp$5 = false;
            }
            if (_tmp$5) {
              right = right + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (left >= 0 && right < n) {
            const frac = ((i - left | 0) + 0) / ((right - left | 0) + 0);
            const _bind = left;
            if (_bind < 0 || _bind >= rr_ms.len) {
              $panic();
            }
            const _tmp$5 = rr_ms.buf[_bind];
            const _bind$2 = right;
            if (_bind$2 < 0 || _bind$2 >= rr_ms.len) {
              $panic();
            }
            const _tmp$6 = rr_ms.buf[_bind$2];
            const _bind$3 = left;
            if (_bind$3 < 0 || _bind$3 >= rr_ms.len) {
              $panic();
            }
            const _bind$4 = _tmp$5 + frac * (_tmp$6 - rr_ms.buf[_bind$3]);
            if (i < 0 || i >= repaired.len) {
              $panic();
            }
            repaired.buf[i] = _bind$4;
          } else {
            if (left >= 0) {
              const _bind = left;
              if (_bind < 0 || _bind >= rr_ms.len) {
                $panic();
              }
              const _bind$2 = rr_ms.buf[_bind];
              if (i < 0 || i >= repaired.len) {
                $panic();
              }
              repaired.buf[i] = _bind$2;
            } else {
              if (right < n) {
                const _bind = right;
                if (_bind < 0 || _bind >= rr_ms.len) {
                  $panic();
                }
                const _bind$2 = rr_ms.buf[_bind];
                if (i < 0 || i >= repaired.len) {
                  $panic();
                }
                repaired.buf[i] = _bind$2;
              }
            }
          }
          break _L;
        }
        _tmp$4 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    nn_ms = repaired;
  }
  const artifact_ratio = (rejected.len + 0) / (n + 0);
  return new _M0TP38ssyy661912moon__cardio3dsp9CleanedRr(nn_ms, rejected, artifact_ratio);
}
function _M0FP38ssyy661912moon__cardio3dsp26lomb__scargle__psd_2einner(times_sec, values, f_min_hz, f_max_hz, num_freqs) {
  const n = times_sec.len;
  if (n !== values.len || n < 4) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter("lomb_scargle_psd requires equal-length arrays with at least 4 samples"));
  }
  if (f_min_hz <= 0 || (f_max_hz <= f_min_hz || num_freqs < 2)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "invalid frequency grid: [";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, f_min_hz);
    const _p$2 = ", ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, f_max_hz);
    const _p$3 = "] with ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_freqs);
    const _p$4 = " points";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const mean = new _M0TPB8MutLocalGdE(0);
  const _bind = values.len;
  const _bind$2 = values.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      mean.val = mean.val + v;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  mean.val = mean.val / (n + 0);
  let y;
  if (n <= 0) {
    y = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGdE(n);
    let _tmp$2 = 0;
    while (true) {
      const _p$2 = _tmp$2;
      if (_p$2 < n) {
        if (_p$2 < 0 || _p$2 >= values.len) {
          $panic();
        }
        const _p$3 = values.buf[_p$2] - mean.val;
        _p.buf[_p$2] = _p$3;
        _tmp$2 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    y = _p;
  }
  const _bind$3 = n - 1 | 0;
  if (_bind$3 < 0 || _bind$3 >= times_sec.len) {
    $panic();
  }
  const _tmp$2 = times_sec.buf[_bind$3];
  if (0 >= times_sec.len) {
    $panic();
  }
  const duration = _tmp$2 - times_sec.buf[0];
  if (duration <= 0) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter("times_sec must span a positive duration"));
  }
  const density_scale = 2 * duration / (n + 0);
  const freqs = _M0MPC15array5Array13Array_2einnerGdE(num_freqs);
  const psd = _M0MPC15array5Array13Array_2einnerGdE(num_freqs);
  const df = (f_max_hz - f_min_hz) / ((num_freqs - 1 | 0) + 0);
  let _tmp$3 = 0;
  while (true) {
    const k = _tmp$3;
    if (k < num_freqs) {
      const f = f_min_hz + (k + 0) * df;
      const w = 6.2831853071795862 * f;
      const two_w = 2 * w;
      let sum_sin2 = 0;
      let sum_cos2 = 0;
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < n) {
          if (i < 0 || i >= times_sec.len) {
            $panic();
          }
          const ang2 = two_w * times_sec.buf[i];
          sum_sin2 = sum_sin2 + _M0FPC14math3sin(ang2);
          sum_cos2 = sum_cos2 + _M0FPC14math3cos(ang2);
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const tau = _M0FPC14math5atan2(sum_sin2, sum_cos2) / two_w;
      let yc = 0;
      let ys = 0;
      let cc = 0;
      let ss = 0;
      let _tmp$5 = 0;
      while (true) {
        const i = _tmp$5;
        if (i < n) {
          if (i < 0 || i >= times_sec.len) {
            $panic();
          }
          const phase = w * (times_sec.buf[i] - tau);
          const c = _M0FPC14math3cos(phase);
          const s = _M0FPC14math3sin(phase);
          const _tmp$6 = yc;
          if (i < 0 || i >= y.len) {
            $panic();
          }
          yc = _tmp$6 + y.buf[i] * c;
          const _tmp$7 = ys;
          if (i < 0 || i >= y.len) {
            $panic();
          }
          ys = _tmp$7 + y.buf[i] * s;
          cc = cc + c * c;
          ss = ss + s * s;
          _tmp$5 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const term_c = cc > 1e-015 ? yc * yc / cc : 0;
      const term_s = ss > 1e-015 ? ys * ys / ss : 0;
      const p_ls = 0.5 * (term_c + term_s);
      _M0MPC15array5Array4pushGdE(freqs, f);
      _M0MPC15array5Array4pushGdE(psd, p_ls * density_scale);
      _tmp$3 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp9PsdResult(freqs, psd));
}
function _M0FP38ssyy661912moon__cardio3dsp15peak__frequency(result, f_low, f_high) {
  const freqs = result.freqs_hz;
  const psd = result.psd;
  let best_f = 0;
  let best_p = -1;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < freqs.len) {
      if (i < 0 || i >= freqs.len) {
        $panic();
      }
      const f = freqs.buf[i];
      let _tmp$2;
      if (f >= f_low) {
        let _tmp$3;
        if (f <= f_high) {
          if (i < 0 || i >= psd.len) {
            $panic();
          }
          _tmp$3 = psd.buf[i] > best_p;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        if (i < 0 || i >= psd.len) {
          $panic();
        }
        best_p = psd.buf[i];
        best_f = f;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best_f;
}
function _M0FP38ssyy661912moon__cardio3dsp20r__peaks__to__rr__ms(r_peaks, fs) {
  if (fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "sampling frequency must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  if (r_peaks.len < 2) {
    return new _M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TPB5ArrayGdE([], 0));
  }
  const out = _M0MPC15array5Array13Array_2einnerGdE(r_peaks.len - 1 | 0);
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < r_peaks.len) {
      if (i < 0 || i >= r_peaks.len) {
        $panic();
      }
      const _tmp$2 = r_peaks.buf[i];
      const _bind = i - 1 | 0;
      if (_bind < 0 || _bind >= r_peaks.len) {
        $panic();
      }
      const dt = ((_tmp$2 - r_peaks.buf[_bind] | 0) + 0) * 1000 / fs;
      if (dt > 0) {
        _M0MPC15array5Array4pushGdE(out, dt);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(out);
}
function _M0FP38ssyy661912moon__cardio3dsp19rr__timestamps__sec(rr_ms) {
  const n = rr_ms.len;
  const ts = _M0MPC15array5Array13Array_2einnerGdE(n);
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _tmp$2 = acc;
      if (i < 0 || i >= rr_ms.len) {
        $panic();
      }
      acc = _tmp$2 + rr_ms.buf[i] / 1000;
      _M0MPC15array5Array4pushGdE(ts, acc);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ts;
}
function _M0FP38ssyy661912moon__cardio3dsp35estimate__respiration__rate_2einner(ecg, r_peaks, fs, use_amplitude, min_resp_hz, max_resp_hz) {
  if (fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "sampling frequency must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11EdrEstimateRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  if (r_peaks.len < 8) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "estimate_respiration_rate requires at least 8 R-peaks, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, r_peaks.len);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11EdrEstimateRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const times = new _M0TPB5ArrayGdE([], 0);
  const series = new _M0TPB5ArrayGdE([], 0);
  let method_name;
  if (use_amplitude) {
    const half_w = _M0MPC16double6Double7to__int(_M0FPC16double5round(0.045 * fs));
    const n = ecg.len;
    const _bind = r_peaks.len;
    const _bind$2 = r_peaks.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const r = _bind$2[_];
        if (r >= 0 && r < n) {
          const lo = (r - half_w | 0) > 0 ? r - half_w | 0 : 0;
          const hi = (r + half_w | 0) < (n - 1 | 0) ? r + half_w | 0 : n - 1 | 0;
          if (r < 0 || r >= ecg.len) {
            $panic();
          }
          let min_v = ecg.buf[r];
          let _tmp$2 = lo;
          while (true) {
            const i = _tmp$2;
            if (i <= hi) {
              if (i < 0 || i >= ecg.len) {
                $panic();
              }
              if (ecg.buf[i] < min_v) {
                if (i < 0 || i >= ecg.len) {
                  $panic();
                }
                min_v = ecg.buf[i];
              }
              _tmp$2 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGdE(times, (r + 0) / fs);
          if (r < 0 || r >= ecg.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGdE(series, ecg.buf[r] - min_v);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    method_name = "EDR-Amplitude";
  } else {
    const _bind = _M0FP38ssyy661912moon__cardio3dsp20r__peaks__to__rr__ms(r_peaks, fs);
    let raw_rr;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      raw_rr = _ok._0;
    } else {
      return _bind;
    }
    const cleaned = _M0FP38ssyy661912moon__cardio3dsp28clean__rr__intervals_2einner(raw_rr, 300, 2000, 0.2, true);
    const ts = _M0FP38ssyy661912moon__cardio3dsp19rr__timestamps__sec(cleaned.nn_ms);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < cleaned.nn_ms.len) {
        if (i < 0 || i >= ts.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGdE(times, ts.buf[i]);
        const _bind$2 = cleaned.nn_ms;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGdE(series, _bind$2.buf[i]);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    method_name = "EDR-RSA";
  }
  const _bind = _M0FP38ssyy661912moon__cardio3dsp26lomb__scargle__psd_2einner(times, series, min_resp_hz, max_resp_hz, 256);
  let psd;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    psd = _ok._0;
  } else {
    return _bind;
  }
  const resp_freq_hz = _M0FP38ssyy661912moon__cardio3dsp15peak__frequency(psd, min_resp_hz, max_resp_hz);
  const total_band = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, min_resp_hz, max_resp_hz);
  const narrow_lo = resp_freq_hz - 0.03 > min_resp_hz ? resp_freq_hz - 0.03 : min_resp_hz;
  const narrow_hi = resp_freq_hz + 0.03 < max_resp_hz ? resp_freq_hz + 0.03 : max_resp_hz;
  const peak_band = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, narrow_lo, narrow_hi);
  const purity = total_band > 1e-012 ? peak_band / total_band : 0;
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11EdrEstimateRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp11EdrEstimate(resp_freq_hz * 60, resp_freq_hz, purity, method_name));
}
function _M0FP38ssyy661912moon__cardio3dsp21fit__burg__ar_2einner(signal, order) {
  const n = signal.len;
  if (n < 4) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "fit_burg_ar requires at least 4 samples, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11BurgArModelRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  if (order < 1 || order >= n) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "AR order ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, order);
    const _p$2 = " must satisfy 1 <= order < signal length (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    const _p$3 = ")";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11BurgArModelRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  let mean = 0;
  const _bind = signal.len;
  const _bind$2 = signal.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      mean = mean + x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  mean = mean / (n + 0);
  const ef = _M0MPC15array5Array13Array_2einnerGdE(n);
  const eb = _M0MPC15array5Array13Array_2einnerGdE(n);
  let var_err = 0;
  const _bind$3 = signal.len;
  const _bind$4 = signal.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const x = _bind$4[_];
      const y = x - mean;
      _M0MPC15array5Array4pushGdE(ef, y);
      _M0MPC15array5Array4pushGdE(eb, y);
      var_err = var_err + y * y;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  var_err = var_err / (n + 0);
  let a = _M0MPC15array5Array4makeGdE(order + 1 | 0, 0);
  const _bind$5 = a;
  if (0 >= _bind$5.len) {
    $panic();
  }
  _bind$5.buf[0] = 1;
  const refl = _M0MPC15array5Array13Array_2einnerGdE(order);
  let _tmp$3 = 1;
  while (true) {
    const m = _tmp$3;
    if (m <= order) {
      let num = 0;
      let den = 0;
      let _tmp$4 = m;
      while (true) {
        const i = _tmp$4;
        if (i < n) {
          if (i < 0 || i >= ef.len) {
            $panic();
          }
          const f = ef.buf[i];
          const _bind$6 = i - 1 | 0;
          if (_bind$6 < 0 || _bind$6 >= eb.len) {
            $panic();
          }
          const b = eb.buf[_bind$6];
          num = num + f * b;
          den = den + (f * f + b * b);
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let k = den > 1e-015 ? -2 * num / den : 0;
      if (k > 0.999999) {
        k = 0.999999;
      } else {
        if (k < -0.999999) {
          k = -0.999999;
        }
      }
      _M0MPC15array5Array4pushGdE(refl, k);
      const next_a = _M0MPC15array5Array4copyGdE(a);
      const _bind$6 = k;
      if (m < 0 || m >= next_a.len) {
        $panic();
      }
      next_a.buf[m] = _bind$6;
      let _tmp$5 = 1;
      while (true) {
        const j = _tmp$5;
        if (j < m) {
          const _bind$7 = a;
          if (j < 0 || j >= _bind$7.len) {
            $panic();
          }
          const _tmp$6 = _bind$7.buf[j];
          const _tmp$7 = k;
          const _bind$8 = a;
          const _bind$9 = m - j | 0;
          if (_bind$9 < 0 || _bind$9 >= _bind$8.len) {
            $panic();
          }
          const _bind$10 = _tmp$6 + _tmp$7 * _bind$8.buf[_bind$9];
          if (j < 0 || j >= next_a.len) {
            $panic();
          }
          next_a.buf[j] = _bind$10;
          _tmp$5 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      a = next_a;
      var_err = var_err * (1 - k * k);
      if (var_err < 0) {
        var_err = 0;
      }
      let _tmp$6 = n - 1 | 0;
      while (true) {
        const i = _tmp$6;
        if (i >= m) {
          if (i < 0 || i >= ef.len) {
            $panic();
          }
          const f_prev = ef.buf[i];
          const _bind$7 = i - 1 | 0;
          if (_bind$7 < 0 || _bind$7 >= eb.len) {
            $panic();
          }
          const b_prev = eb.buf[_bind$7];
          const _bind$8 = f_prev + k * b_prev;
          if (i < 0 || i >= ef.len) {
            $panic();
          }
          ef.buf[i] = _bind$8;
          const _bind$9 = b_prev + k * f_prev;
          if (i < 0 || i >= eb.len) {
            $panic();
          }
          eb.buf[i] = _bind$9;
          _tmp$6 = i - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$3 = m + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp11BurgArModelRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp11BurgArModel(order, a, refl, var_err));
}
function _M0FP38ssyy661912moon__cardio3dsp21burg__ar__psd_2einner(signal, fs, order, nfft) {
  if (fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "sampling frequency must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const eff_order = order < (signal.len - 1 | 0) ? order : signal.len - 2 | 0;
  const _bind = _M0FP38ssyy661912moon__cardio3dsp21fit__burg__ar_2einner(signal, eff_order);
  let model;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    model = _ok._0;
  } else {
    return _bind;
  }
  const fft_len = _M0FP38ssyy661912moon__cardio3dsp20next__power__of__two(nfft > (eff_order + 2 | 0) ? nfft : eff_order + 2 | 0);
  const buf = _M0MPC15array5Array4makeGRP38ssyy661912moon__cardio3dsp7ComplexE(fft_len, _M0MP38ssyy661912moon__cardio3dsp7Complex3new(0, 0));
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k <= model.order) {
      const _bind$2 = model.coeffs;
      if (k < 0 || k >= _bind$2.len) {
        $panic();
      }
      const _bind$3 = _M0MP38ssyy661912moon__cardio3dsp7Complex3new(_bind$2.buf[k], 0);
      if (k < 0 || k >= buf.len) {
        $panic();
      }
      buf.buf[k] = _bind$3;
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = _M0FP38ssyy661912moon__cardio3dsp11fft__radix2(buf);
  let h_spec;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    h_spec = _ok._0;
  } else {
    return _bind$2;
  }
  const n_bins = (fft_len / 2 | 0) + 1 | 0;
  const df = fs / (fft_len + 0);
  const freqs = _M0MPC15array5Array13Array_2einnerGdE(n_bins);
  const psd = _M0MPC15array5Array13Array_2einnerGdE(n_bins);
  let _tmp$2 = 0;
  while (true) {
    const idx = _tmp$2;
    if (idx < n_bins) {
      if (idx < 0 || idx >= h_spec.len) {
        $panic();
      }
      const _p = h_spec.buf[idx];
      const denom = _p.re * _p.re + _p.im * _p.im;
      const scale = idx === 0 || idx === (n_bins - 1 | 0) ? model.noise_variance / fs : 2 * model.noise_variance / fs;
      const p = denom > 1e-018 ? scale / denom : 0;
      _M0MPC15array5Array4pushGdE(freqs, (idx + 0) * df);
      _M0MPC15array5Array4pushGdE(psd, p);
      _tmp$2 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp9PsdResultRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp9PsdResult(freqs, psd));
}
function _M0FP38ssyy661912moon__cardio3dsp31resample__cubic__spline_2einner(times_sec, values, target_fs) {
  const n = times_sec.len;
  if (n !== values.len) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter("times_sec and values must have equal length"));
  }
  if (target_fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "target_fs must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, target_fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  if (n < 2) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter("at least 2 points required for interpolation"));
  }
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= times_sec.len) {
        $panic();
      }
      const _tmp$2 = times_sec.buf[i];
      const _bind = i - 1 | 0;
      if (_bind < 0 || _bind >= times_sec.len) {
        $panic();
      }
      if (_tmp$2 <= times_sec.buf[_bind]) {
        return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter("times_sec must be strictly increasing"));
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (0 >= times_sec.len) {
    $panic();
  }
  const t0 = times_sec.buf[0];
  const _bind = n - 1 | 0;
  if (_bind < 0 || _bind >= times_sec.len) {
    $panic();
  }
  const t_end = times_sec.buf[_bind];
  const dt = 1 / target_fs;
  const m = _M0MPC16double6Double7to__int(_M0FPC16double5floor((t_end - t0) * target_fs)) + 1 | 0;
  if (n === 2) {
    const out_t = _M0MPC15array5Array13Array_2einnerGdE(m);
    const out_v = _M0MPC15array5Array13Array_2einnerGdE(m);
    if (1 >= values.len) {
      $panic();
    }
    const _tmp$2 = values.buf[1];
    if (0 >= values.len) {
      $panic();
    }
    const _tmp$3 = _tmp$2 - values.buf[0];
    if (1 >= times_sec.len) {
      $panic();
    }
    const _tmp$4 = times_sec.buf[1];
    if (0 >= times_sec.len) {
      $panic();
    }
    const slope = _tmp$3 / (_tmp$4 - times_sec.buf[0]);
    let _tmp$5 = 0;
    while (true) {
      const k = _tmp$5;
      if (k < m) {
        const tk = t0 + (k + 0) * dt;
        _M0MPC15array5Array4pushGdE(out_t, tk);
        if (0 >= values.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGdE(out_v, values.buf[0] + slope * (tk - t0));
        _tmp$5 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp13UniformSeries(target_fs, out_t, out_v));
  }
  const _p = n - 1 | 0;
  let h;
  if (_p <= 0) {
    h = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p);
    let _tmp$2 = 0;
    while (true) {
      const _p$3 = _tmp$2;
      if (_p$3 < _p) {
        const _p$4 = _p$3 + 1 | 0;
        if (_p$4 < 0 || _p$4 >= times_sec.len) {
          $panic();
        }
        const _tmp$3 = times_sec.buf[_p$4];
        if (_p$3 < 0 || _p$3 >= times_sec.len) {
          $panic();
        }
        const _p$5 = _tmp$3 - times_sec.buf[_p$3];
        _p$2.buf[_p$3] = _p$5;
        _tmp$2 = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    h = _p$2;
  }
  const alpha = _M0MPC15array5Array4makeGdE(n, 0);
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < (n - 1 | 0)) {
      if (i < 0 || i >= h.len) {
        $panic();
      }
      const _tmp$3 = 3 / h.buf[i];
      const _bind$2 = i + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= values.len) {
        $panic();
      }
      const _tmp$4 = values.buf[_bind$2];
      if (i < 0 || i >= values.len) {
        $panic();
      }
      const _tmp$5 = _tmp$3 * (_tmp$4 - values.buf[i]);
      const _bind$3 = i - 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= h.len) {
        $panic();
      }
      const _tmp$6 = 3 / h.buf[_bind$3];
      if (i < 0 || i >= values.len) {
        $panic();
      }
      const _tmp$7 = values.buf[i];
      const _bind$4 = i - 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= values.len) {
        $panic();
      }
      const _bind$5 = _tmp$5 - _tmp$6 * (_tmp$7 - values.buf[_bind$4]);
      if (i < 0 || i >= alpha.len) {
        $panic();
      }
      alpha.buf[i] = _bind$5;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const l = _M0MPC15array5Array4makeGdE(n, 1);
  const mu = _M0MPC15array5Array4makeGdE(n, 0);
  const z = _M0MPC15array5Array4makeGdE(n, 0);
  let _tmp$3 = 1;
  while (true) {
    const i = _tmp$3;
    if (i < (n - 1 | 0)) {
      const _bind$2 = i + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= times_sec.len) {
        $panic();
      }
      const _tmp$4 = times_sec.buf[_bind$2];
      const _bind$3 = i - 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= times_sec.len) {
        $panic();
      }
      const _tmp$5 = 2 * (_tmp$4 - times_sec.buf[_bind$3]);
      const _bind$4 = i - 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= h.len) {
        $panic();
      }
      const _tmp$6 = h.buf[_bind$4];
      const _bind$5 = i - 1 | 0;
      if (_bind$5 < 0 || _bind$5 >= mu.len) {
        $panic();
      }
      const _bind$6 = _tmp$5 - _tmp$6 * mu.buf[_bind$5];
      if (i < 0 || i >= l.len) {
        $panic();
      }
      l.buf[i] = _bind$6;
      if (i < 0 || i >= h.len) {
        $panic();
      }
      const _tmp$7 = h.buf[i];
      if (i < 0 || i >= l.len) {
        $panic();
      }
      const _bind$7 = _tmp$7 / l.buf[i];
      if (i < 0 || i >= mu.len) {
        $panic();
      }
      mu.buf[i] = _bind$7;
      if (i < 0 || i >= alpha.len) {
        $panic();
      }
      const _tmp$8 = alpha.buf[i];
      const _bind$8 = i - 1 | 0;
      if (_bind$8 < 0 || _bind$8 >= h.len) {
        $panic();
      }
      const _tmp$9 = h.buf[_bind$8];
      const _bind$9 = i - 1 | 0;
      if (_bind$9 < 0 || _bind$9 >= z.len) {
        $panic();
      }
      const _tmp$10 = _tmp$8 - _tmp$9 * z.buf[_bind$9];
      if (i < 0 || i >= l.len) {
        $panic();
      }
      const _bind$10 = _tmp$10 / l.buf[i];
      if (i < 0 || i >= z.len) {
        $panic();
      }
      z.buf[i] = _bind$10;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const c = _M0MPC15array5Array4makeGdE(n, 0);
  const b = _M0MPC15array5Array4makeGdE(n - 1 | 0, 0);
  const d = _M0MPC15array5Array4makeGdE(n - 1 | 0, 0);
  let _tmp$4 = n - 2 | 0;
  while (true) {
    const j = _tmp$4;
    if (j >= 0) {
      if (j < 0 || j >= z.len) {
        $panic();
      }
      const _tmp$5 = z.buf[j];
      if (j < 0 || j >= mu.len) {
        $panic();
      }
      const _tmp$6 = mu.buf[j];
      const _bind$2 = j + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= c.len) {
        $panic();
      }
      const _bind$3 = _tmp$5 - _tmp$6 * c.buf[_bind$2];
      if (j < 0 || j >= c.len) {
        $panic();
      }
      c.buf[j] = _bind$3;
      const _bind$4 = j + 1 | 0;
      if (_bind$4 < 0 || _bind$4 >= values.len) {
        $panic();
      }
      const _tmp$7 = values.buf[_bind$4];
      if (j < 0 || j >= values.len) {
        $panic();
      }
      const _tmp$8 = _tmp$7 - values.buf[j];
      if (j < 0 || j >= h.len) {
        $panic();
      }
      const _tmp$9 = _tmp$8 / h.buf[j];
      if (j < 0 || j >= h.len) {
        $panic();
      }
      const _tmp$10 = h.buf[j];
      const _bind$5 = j + 1 | 0;
      if (_bind$5 < 0 || _bind$5 >= c.len) {
        $panic();
      }
      const _tmp$11 = c.buf[_bind$5];
      if (j < 0 || j >= c.len) {
        $panic();
      }
      const _bind$6 = _tmp$9 - _tmp$10 * (_tmp$11 + 2 * c.buf[j]) / 3;
      if (j < 0 || j >= b.len) {
        $panic();
      }
      b.buf[j] = _bind$6;
      const _bind$7 = j + 1 | 0;
      if (_bind$7 < 0 || _bind$7 >= c.len) {
        $panic();
      }
      const _tmp$12 = c.buf[_bind$7];
      if (j < 0 || j >= c.len) {
        $panic();
      }
      const _tmp$13 = _tmp$12 - c.buf[j];
      if (j < 0 || j >= h.len) {
        $panic();
      }
      const _bind$8 = _tmp$13 / (3 * h.buf[j]);
      if (j < 0 || j >= d.len) {
        $panic();
      }
      d.buf[j] = _bind$8;
      _tmp$4 = j - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out_t = _M0MPC15array5Array13Array_2einnerGdE(m);
  const out_v = _M0MPC15array5Array13Array_2einnerGdE(m);
  let seg = 0;
  let _tmp$5 = 0;
  while (true) {
    const k = _tmp$5;
    if (k < m) {
      const tk = t0 + (k + 0) * dt;
      while (true) {
        let _tmp$6;
        if (seg < (n - 2 | 0)) {
          const _bind$2 = seg + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= times_sec.len) {
            $panic();
          }
          _tmp$6 = tk > times_sec.buf[_bind$2];
        } else {
          _tmp$6 = false;
        }
        if (_tmp$6) {
          seg = seg + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$2 = seg;
      if (_bind$2 < 0 || _bind$2 >= times_sec.len) {
        $panic();
      }
      const dx = tk - times_sec.buf[_bind$2];
      const _bind$3 = seg;
      if (_bind$3 < 0 || _bind$3 >= values.len) {
        $panic();
      }
      const _tmp$6 = values.buf[_bind$3];
      const _bind$4 = seg;
      if (_bind$4 < 0 || _bind$4 >= b.len) {
        $panic();
      }
      const _tmp$7 = b.buf[_bind$4];
      const _bind$5 = seg;
      if (_bind$5 < 0 || _bind$5 >= c.len) {
        $panic();
      }
      const _tmp$8 = c.buf[_bind$5];
      const _bind$6 = seg;
      if (_bind$6 < 0 || _bind$6 >= d.len) {
        $panic();
      }
      const y = _tmp$6 + dx * (_tmp$7 + dx * (_tmp$8 + dx * d.buf[_bind$6]));
      _M0MPC15array5Array4pushGdE(out_t, tk);
      _M0MPC15array5Array4pushGdE(out_v, y);
      _tmp$5 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp13UniformSeriesRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp13UniformSeries(target_fs, out_t, out_v));
}
function _M0FP38ssyy661912moon__cardio3dsp23five__point__derivative(x) {
  const n = x.len;
  const out = _M0MPC15array5Array4makeGdE(n, 0);
  if (n < 5) {
    return out;
  }
  let _tmp = 2;
  while (true) {
    const i = _tmp;
    if (i < (n - 2 | 0)) {
      const _bind = i - 2 | 0;
      if (_bind < 0 || _bind >= x.len) {
        $panic();
      }
      const _tmp$2 = -x.buf[_bind];
      const _bind$2 = i - 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= x.len) {
        $panic();
      }
      const _tmp$3 = _tmp$2 - 2 * x.buf[_bind$2];
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= x.len) {
        $panic();
      }
      const _tmp$4 = _tmp$3 + 2 * x.buf[_bind$3];
      const _bind$4 = i + 2 | 0;
      if (_bind$4 < 0 || _bind$4 >= x.len) {
        $panic();
      }
      const _bind$5 = (_tmp$4 + x.buf[_bind$4]) / 8;
      if (i < 0 || i >= out.len) {
        $panic();
      }
      out.buf[i] = _bind$5;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP38ssyy661912moon__cardio3dsp27moving__window__integration(x, window_samples) {
  const n = x.len;
  if (n === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const win = window_samples < 1 ? 1 : window_samples;
  const half = win / 2 | 0;
  const prefix = _M0MPC15array5Array13Array_2einnerGdE(n + 1 | 0);
  _M0MPC15array5Array4pushGdE(prefix, 0);
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _tmp$2 = acc;
      if (i < 0 || i >= x.len) {
        $panic();
      }
      acc = _tmp$2 + x.buf[i];
      _M0MPC15array5Array4pushGdE(prefix, acc);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGdE(n);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      const lo = (i - half | 0) > 0 ? i - half | 0 : 0;
      const hi = ((i + half | 0) + 1 | 0) < n ? (i + half | 0) + 1 | 0 : n;
      if (hi < 0 || hi >= prefix.len) {
        $panic();
      }
      const _tmp$3 = prefix.buf[hi];
      if (lo < 0 || lo >= prefix.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(out, (_tmp$3 - prefix.buf[lo]) / ((hi - lo | 0) + 0));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP38ssyy661912moon__cardio3dsp18find__local__peaks(signal, min_distance) {
  const n = signal.len;
  if (n < 3) {
    return new _M0TPB5ArrayGiE([], 0);
  }
  const raw = new _M0TPB5ArrayGiE([], 0);
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < (n - 1 | 0)) {
      let _tmp$2;
      if (i < 0 || i >= signal.len) {
        $panic();
      }
      const _tmp$3 = signal.buf[i];
      const _bind = i - 1 | 0;
      if (_bind < 0 || _bind >= signal.len) {
        $panic();
      }
      if (_tmp$3 >= signal.buf[_bind]) {
        if (i < 0 || i >= signal.len) {
          $panic();
        }
        const _tmp$4 = signal.buf[i];
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= signal.len) {
          $panic();
        }
        _tmp$2 = _tmp$4 > signal.buf[_bind$2];
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _M0MPC15array5Array4pushGiE(raw, i);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const filtered = new _M0TPB5ArrayGiE([], 0);
  const _bind = raw.len;
  const _bind$2 = raw.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const idx = _bind$2[_];
      if (filtered.len === 0) {
        _M0MPC15array5Array4pushGiE(filtered, idx);
      } else {
        const _bind$3 = filtered.len - 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= filtered.len) {
          $panic();
        }
        const prev = filtered.buf[_bind$3];
        if ((idx - prev | 0) < min_distance) {
          if (idx < 0 || idx >= signal.len) {
            $panic();
          }
          const _tmp$3 = signal.buf[idx];
          if (prev < 0 || prev >= signal.len) {
            $panic();
          }
          if (_tmp$3 > signal.buf[prev]) {
            const _bind$4 = filtered.len - 1 | 0;
            if (_bind$4 < 0 || _bind$4 >= filtered.len) {
              $panic();
            }
            filtered.buf[_bind$4] = idx;
          }
        } else {
          _M0MPC15array5Array4pushGiE(filtered, idx);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return filtered;
}
function _M0FP38ssyy661912moon__cardio3dsp15max__abs__slope(bp, center, radius) {
  const n = bp.len;
  const lo = (center - radius | 0) > 1 ? center - radius | 0 : 1;
  const hi = (center + radius | 0) < (n - 1 | 0) ? center + radius | 0 : n - 1 | 0;
  let best = 0;
  let _tmp = lo;
  while (true) {
    const i = _tmp;
    if (i <= hi) {
      if (i < 0 || i >= bp.len) {
        $panic();
      }
      const _tmp$2 = bp.buf[i];
      const _bind = i - 1 | 0;
      if (_bind < 0 || _bind >= bp.len) {
        $panic();
      }
      const slope = Math.abs(_tmp$2 - bp.buf[_bind]);
      if (slope > best) {
        best = slope;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0FP38ssyy661912moon__cardio3dsp15refine__r__peak(ecg, approx, search_radius) {
  const n = ecg.len;
  const lo = (approx - search_radius | 0) > 0 ? approx - search_radius | 0 : 0;
  const hi = (approx + search_radius | 0) < (n - 1 | 0) ? approx + search_radius | 0 : n - 1 | 0;
  let max_pos_idx = lo;
  if (lo < 0 || lo >= ecg.len) {
    $panic();
  }
  let max_pos_val = ecg.buf[lo];
  let max_abs_idx = lo;
  if (lo < 0 || lo >= ecg.len) {
    $panic();
  }
  let max_abs_val = Math.abs(ecg.buf[lo]);
  let _tmp = lo + 1 | 0;
  while (true) {
    const i = _tmp;
    if (i <= hi) {
      if (i < 0 || i >= ecg.len) {
        $panic();
      }
      const v = ecg.buf[i];
      if (v > max_pos_val) {
        max_pos_val = v;
        max_pos_idx = i;
      }
      if (Math.abs(v) > max_abs_val) {
        max_abs_val = Math.abs(v);
        max_abs_idx = i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return max_pos_val >= 0.5 * max_abs_val ? max_pos_idx : max_abs_idx;
}
function _M0FP38ssyy661912moon__cardio3dsp21butterworth__highpass(cutoff_hz, fs) {
  if (fs <= 0 || (cutoff_hz <= 0 || cutoff_hz >= 0.5 * fs)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "highpass cutoff ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, cutoff_hz);
    const _p$2 = " Hz must lie strictly inside (0, fs/2) for fs=";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const k = _M0FPC14math3tan(3.1415926535897931 * cutoff_hz / fs);
  const k2 = k * k;
  const sqrt2 = Math.sqrt(2);
  const norm = 1 / (1 + sqrt2 * k + k2);
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp6Biquad(norm, -2 * norm, norm, 2 * (k2 - 1) * norm, (1 - sqrt2 * k + k2) * norm));
}
function _M0FP38ssyy661912moon__cardio3dsp20butterworth__lowpass(cutoff_hz, fs) {
  if (fs <= 0 || (cutoff_hz <= 0 || cutoff_hz >= 0.5 * fs)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "lowpass cutoff ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, cutoff_hz);
    const _p$2 = " Hz must lie strictly inside (0, fs/2) for fs=";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const k = _M0FPC14math3tan(3.1415926535897931 * cutoff_hz / fs);
  const k2 = k * k;
  const sqrt2 = Math.sqrt(2);
  const norm = 1 / (1 + sqrt2 * k + k2);
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp6Biquad(k2 * norm, 2 * k2 * norm, k2 * norm, 2 * (k2 - 1) * norm, (1 - sqrt2 * k + k2) * norm));
}
function _M0FP38ssyy661912moon__cardio3dsp21butterworth__bandpass(low_hz, high_hz, fs) {
  if (low_hz >= high_hz) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bandpass low_hz (";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, low_hz);
    const _p$2 = ") must be < high_hz (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, high_hz);
    const _p$3 = ")";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const _bind = _M0FP38ssyy661912moon__cardio3dsp21butterworth__highpass(low_hz, fs);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  const _tmp$2 = _tmp;
  const _bind$2 = _M0FP38ssyy661912moon__cardio3dsp20butterworth__lowpass(high_hz, fs);
  let _tmp$3;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _tmp$3 = _ok._0;
  } else {
    return _bind$2;
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TPB5ArrayGRP38ssyy661912moon__cardio3dsp6BiquadE([_tmp$2, _tmp$3], 2));
}
function _M0FP38ssyy661912moon__cardio3dsp16biquad__step__zi(bq) {
  const denom = 1 + bq.a1 + bq.a2;
  if (Math.abs(denom) < 1e-012) {
    return _M0FP38ssyy661912moon__cardio3dsp16biquad__step__ziN5tupleS2875;
  }
  const dc_gain = (bq.b0 + bq.b1 + bq.b2) / denom;
  const z1 = dc_gain - bq.b0;
  const z2 = bq.b2 - bq.a2 * dc_gain;
  return { _0: z1, _1: z2 };
}
function _M0FP38ssyy661912moon__cardio3dsp13apply__biquad(bq, signal) {
  const n = signal.len;
  if (n === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const out = _M0MPC15array5Array13Array_2einnerGdE(n);
  const _bind = _M0FP38ssyy661912moon__cardio3dsp16biquad__step__zi(bq);
  const _zi1 = _bind._0;
  const _zi2 = _bind._1;
  if (0 >= signal.len) {
    $panic();
  }
  const x0 = signal.buf[0];
  let z1 = _zi1 * x0;
  let z2 = _zi2 * x0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= signal.len) {
        $panic();
      }
      const x = signal.buf[i];
      const y = bq.b0 * x + z1;
      z1 = bq.b1 * x - bq.a1 * y + z2;
      z2 = bq.b2 * x - bq.a2 * y;
      _M0MPC15array5Array4pushGdE(out, y);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP38ssyy661912moon__cardio3dsp16filtfilt__biquad(bq, signal) {
  const n = signal.len;
  if (n <= 3) {
    return _M0FP38ssyy661912moon__cardio3dsp13apply__biquad(bq, signal);
  }
  const pad = (n - 1 | 0) < 18 ? n - 1 | 0 : 18;
  const total = n + (Math.imul(2, pad) | 0) | 0;
  const padded = _M0MPC15array5Array13Array_2einnerGdE(total);
  if (0 >= signal.len) {
    $panic();
  }
  const left_edge = signal.buf[0];
  let _tmp = pad;
  while (true) {
    const i = _tmp;
    if (i >= 1) {
      const _tmp$2 = 2 * left_edge;
      if (i < 0 || i >= signal.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(padded, _tmp$2 - signal.buf[i]);
      _tmp = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      if (i < 0 || i >= signal.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(padded, signal.buf[i]);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = n - 1 | 0;
  if (_bind < 0 || _bind >= signal.len) {
    $panic();
  }
  const right_edge = signal.buf[_bind];
  let _tmp$3 = 1;
  while (true) {
    const i = _tmp$3;
    if (i <= pad) {
      const _tmp$4 = 2 * right_edge;
      const _bind$2 = (n - 1 | 0) - i | 0;
      if (_bind$2 < 0 || _bind$2 >= signal.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(padded, _tmp$4 - signal.buf[_bind$2]);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const fwd = _M0FP38ssyy661912moon__cardio3dsp13apply__biquad(bq, padded);
  const rev = _M0MPC15array5Array13Array_2einnerGdE(total);
  let _tmp$4 = total - 1 | 0;
  while (true) {
    const i = _tmp$4;
    if (i >= 0) {
      if (i < 0 || i >= fwd.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(rev, fwd.buf[i]);
      _tmp$4 = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const bwd = _M0FP38ssyy661912moon__cardio3dsp13apply__biquad(bq, rev);
  const out = _M0MPC15array5Array13Array_2einnerGdE(n);
  let _tmp$5 = 0;
  while (true) {
    const i = _tmp$5;
    if (i < n) {
      const _bind$2 = (total - 1 | 0) - (pad + i | 0) | 0;
      if (_bind$2 < 0 || _bind$2 >= bwd.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(out, bwd.buf[_bind$2]);
      _tmp$5 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP38ssyy661912moon__cardio3dsp13filtfilt__sos(sections, signal) {
  let cur = signal;
  const _bind = sections.len;
  const _bind$2 = sections.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const bq = _bind$2[_];
      cur = _M0FP38ssyy661912moon__cardio3dsp16filtfilt__biquad(bq, cur);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return cur;
}
function _M0FP38ssyy661912moon__cardio3dsp31detect__r__peaks__pan__tompkins(ecg, fs) {
  if (fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "sampling frequency must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const n = ecg.len;
  if (n < 10) {
    return new _M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TPB5ArrayGiE([], 0));
  }
  const high_cut = 15 < 0.45 * fs ? 15 : 0.45 * fs;
  const low_cut = 5 < high_cut * 0.5 ? 5 : high_cut * 0.4;
  const _bind = _M0FP38ssyy661912moon__cardio3dsp21butterworth__bandpass(low_cut, high_cut, fs);
  let bp_sos;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    bp_sos = _ok._0;
  } else {
    return _bind;
  }
  const bp = _M0FP38ssyy661912moon__cardio3dsp13filtfilt__sos(bp_sos, ecg);
  const ref_high = 40 < 0.45 * fs ? 40 : 0.45 * fs;
  const ref_low = 0.5 < ref_high * 0.2 ? 0.5 : ref_high * 0.1;
  const _bind$2 = _M0FP38ssyy661912moon__cardio3dsp21butterworth__bandpass(ref_low, ref_high, fs);
  let _tmp;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _tmp = _ok._0;
  } else {
    return _bind$2;
  }
  const ref_ecg = _M0FP38ssyy661912moon__cardio3dsp13filtfilt__sos(_tmp, ecg);
  const deriv = _M0FP38ssyy661912moon__cardio3dsp23five__point__derivative(bp);
  let sq;
  if (n <= 0) {
    sq = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGdE(n);
    let _tmp$2 = 0;
    while (true) {
      const _p$2 = _tmp$2;
      if (_p$2 < n) {
        if (_p$2 < 0 || _p$2 >= deriv.len) {
          $panic();
        }
        const _tmp$3 = deriv.buf[_p$2];
        if (_p$2 < 0 || _p$2 >= deriv.len) {
          $panic();
        }
        const _p$3 = _tmp$3 * deriv.buf[_p$2];
        _p.buf[_p$2] = _p$3;
        _tmp$2 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    sq = _p;
  }
  const mwi_win = _M0MPC16double6Double7to__int(_M0FPC16double5round(0.15 * fs));
  const mwi = _M0FP38ssyy661912moon__cardio3dsp27moving__window__integration(sq, mwi_win);
  const refractory = _M0MPC16double6Double7to__int(_M0FPC16double5round(0.2 * fs));
  const t_wave_window = _M0MPC16double6Double7to__int(_M0FPC16double5round(0.36 * fs));
  const slope_radius = _M0MPC16double6Double7to__int(_M0FPC16double5round(0.075 * fs));
  const candidates = _M0FP38ssyy661912moon__cardio3dsp18find__local__peaks(mwi, refractory);
  if (candidates.len === 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TPB5ArrayGiE([], 0));
  }
  const init_samples = _M0MPC16double6Double7to__int(_M0FPC16double5round(2 * fs));
  const init_end = init_samples < n ? init_samples : n;
  let init_max = 0;
  let init_mean = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < init_end) {
      if (i < 0 || i >= mwi.len) {
        $panic();
      }
      if (mwi.buf[i] > init_max) {
        if (i < 0 || i >= mwi.len) {
          $panic();
        }
        init_max = mwi.buf[i];
      }
      const _tmp$3 = init_mean;
      if (i < 0 || i >= mwi.len) {
        $panic();
      }
      init_mean = _tmp$3 + mwi.buf[i];
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  init_mean = init_mean / (init_end + 0);
  let spki = 0.75 * init_max;
  let npki = 0.5 * init_mean;
  let thresh1 = npki + 0.25 * (spki - npki);
  let thresh2 = 0.5 * thresh1;
  const detected_mwi = new _M0TPB5ArrayGiE([], 0);
  const rr_history = new _M0TPB5ArrayGiE([], 0);
  let last_qrs_slope = 0;
  let _tmp$3 = 0;
  while (true) {
    const c_idx = _tmp$3;
    if (c_idx < candidates.len) {
      if (c_idx < 0 || c_idx >= candidates.len) {
        $panic();
      }
      const p_idx = candidates.buf[c_idx];
      if (p_idx < 0 || p_idx >= mwi.len) {
        $panic();
      }
      const p_val = mwi.buf[p_idx];
      if (!(detected_mwi.len === 0) && !(rr_history.len === 0)) {
        let rr_sum = 0;
        const _bind$3 = rr_history.len;
        const _bind$4 = rr_history.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$3) {
            const r = _bind$4[_];
            rr_sum = rr_sum + r | 0;
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const rr_avg = (rr_sum + 0) / (rr_history.len + 0);
        const _bind$5 = detected_mwi.len - 1 | 0;
        if (_bind$5 < 0 || _bind$5 >= detected_mwi.len) {
          $panic();
        }
        const last_qrs = detected_mwi.buf[_bind$5];
        if ((p_idx - last_qrs | 0) + 0 > 1.66 * rr_avg) {
          let best_sb_idx = -1;
          let best_sb_val = thresh2;
          let _tmp$5 = c_idx - 1 | 0;
          while (true) {
            const k = _tmp$5;
            if (k >= 0) {
              if (k < 0 || k >= candidates.len) {
                $panic();
              }
              const cand = candidates.buf[k];
              if (cand <= (last_qrs + refractory | 0)) {
                break;
              }
              let _tmp$6;
              if ((p_idx - cand | 0) >= refractory) {
                if (cand < 0 || cand >= mwi.len) {
                  $panic();
                }
                _tmp$6 = mwi.buf[cand] > best_sb_val;
              } else {
                _tmp$6 = false;
              }
              if (_tmp$6) {
                if (cand < 0 || cand >= mwi.len) {
                  $panic();
                }
                best_sb_val = mwi.buf[cand];
                best_sb_idx = cand;
              }
              _tmp$5 = k - 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (best_sb_idx >= 0) {
            const sb_rr = best_sb_idx - last_qrs | 0;
            _M0MPC15array5Array4pushGiE(detected_mwi, best_sb_idx);
            _M0MPC15array5Array4pushGiE(rr_history, sb_rr);
            if (rr_history.len > 8) {
              _M0MPC15array5Array6removeGiE(rr_history, 0);
            }
            spki = 0.25 * best_sb_val + 0.75 * spki;
            thresh1 = npki + 0.25 * (spki - npki);
            thresh2 = 0.5 * thresh1;
            last_qrs_slope = _M0FP38ssyy661912moon__cardio3dsp15max__abs__slope(bp, best_sb_idx, slope_radius);
          }
        }
      }
      if (p_val > thresh1) {
        let is_qrs = true;
        const cur_slope = _M0FP38ssyy661912moon__cardio3dsp15max__abs__slope(bp, p_idx, slope_radius);
        if (!(detected_mwi.len === 0)) {
          const _bind$3 = detected_mwi.len - 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= detected_mwi.len) {
            $panic();
          }
          const last_qrs = detected_mwi.buf[_bind$3];
          const gap = p_idx - last_qrs | 0;
          if (gap < refractory) {
            is_qrs = false;
          } else {
            if (gap < t_wave_window && cur_slope < 0.5 * last_qrs_slope) {
              is_qrs = false;
            }
          }
        }
        if (is_qrs) {
          if (!(detected_mwi.len === 0)) {
            const _bind$3 = detected_mwi.len - 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= detected_mwi.len) {
              $panic();
            }
            const rr = p_idx - detected_mwi.buf[_bind$3] | 0;
            _M0MPC15array5Array4pushGiE(rr_history, rr);
            if (rr_history.len > 8) {
              _M0MPC15array5Array6removeGiE(rr_history, 0);
            }
          }
          _M0MPC15array5Array4pushGiE(detected_mwi, p_idx);
          spki = 0.125 * p_val + 0.875 * spki;
          last_qrs_slope = cur_slope;
        } else {
          npki = 0.125 * p_val + 0.875 * npki;
        }
      } else {
        npki = 0.125 * p_val + 0.875 * npki;
      }
      thresh1 = npki + 0.25 * (spki - npki);
      thresh2 = 0.5 * thresh1;
      _tmp$3 = c_idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const refine_radius = _M0MPC16double6Double7to__int(_M0FPC16double5round(0.08 * fs));
  const refined = _M0MPC15array5Array13Array_2einnerGiE(detected_mwi.len);
  const _bind$3 = detected_mwi.len;
  const _bind$4 = detected_mwi.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$3) {
      const approx = _bind$4[_];
      const r = _M0FP38ssyy661912moon__cardio3dsp15refine__r__peak(ref_ecg, approx, refine_radius);
      let _tmp$5;
      if (refined.len === 0) {
        _tmp$5 = true;
      } else {
        const _bind$5 = refined.len - 1 | 0;
        if (_bind$5 < 0 || _bind$5 >= refined.len) {
          $panic();
        }
        _tmp$5 = (r - refined.buf[_bind$5] | 0) >= refractory;
      }
      if (_tmp$5) {
        _M0MPC15array5Array4pushGiE(refined, r);
      } else {
        if (r < 0 || r >= ref_ecg.len) {
          $panic();
        }
        const _tmp$6 = Math.abs(ref_ecg.buf[r]);
        const _bind$5 = refined.len - 1 | 0;
        if (_bind$5 < 0 || _bind$5 >= refined.len) {
          $panic();
        }
        const _bind$6 = refined.buf[_bind$5];
        if (_bind$6 < 0 || _bind$6 >= ref_ecg.len) {
          $panic();
        }
        if (_tmp$6 > Math.abs(ref_ecg.buf[_bind$6])) {
          const _bind$7 = refined.len - 1 | 0;
          if (_bind$7 < 0 || _bind$7 >= refined.len) {
            $panic();
          }
          refined.buf[_bind$7] = r;
        }
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGiERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(refined);
}
function _M0FP38ssyy661912moon__cardio3dsp26evaluate__r__peaks_2einner(detected, ground_truth, fs, tolerance_ms) {
  const tol_samples = _M0MPC16double6Double7to__int(_M0FPC16double5round(tolerance_ms * fs / 1000));
  const used_det = _M0MPC15array5Array4makeGbE(detected.len, false);
  let tp = 0;
  let abs_err_sum_samples = 0;
  const _bind = ground_truth.len;
  const _bind$2 = ground_truth.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const gt = _bind$2[_];
      let best_j = -1;
      let best_dist = tol_samples + 1 | 0;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < detected.len) {
          _L: {
            if (j < 0 || j >= used_det.len) {
              $panic();
            }
            if (used_det.buf[j]) {
              break _L;
            }
            if (j < 0 || j >= detected.len) {
              $panic();
            }
            const _p = detected.buf[j] - gt | 0;
            const d = _p < 0 ? -_p | 0 : _p;
            if (d <= tol_samples && d < best_dist) {
              best_dist = d;
              best_j = j;
            }
            break _L;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (best_j >= 0) {
        const _bind$3 = best_j;
        if (_bind$3 < 0 || _bind$3 >= used_det.len) {
          $panic();
        }
        used_det.buf[_bind$3] = true;
        tp = tp + 1 | 0;
        abs_err_sum_samples = abs_err_sum_samples + (best_dist + 0);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const fn_cnt = ground_truth.len - tp | 0;
  const fp_cnt = detected.len - tp | 0;
  const sens = (tp + fn_cnt | 0) > 0 ? (tp + 0) / ((tp + fn_cnt | 0) + 0) : 1;
  const ppv = (tp + fp_cnt | 0) > 0 ? (tp + 0) / ((tp + fp_cnt | 0) + 0) : 1;
  const f1 = sens + ppv > 0 ? 2 * sens * ppv / (sens + ppv) : 0;
  const mean_err_ms = tp > 0 && fs > 0 ? abs_err_sum_samples / (tp + 0) * 1000 / fs : 0;
  return new _M0TP38ssyy661912moon__cardio3dsp15DetectorMetrics(tp, fp_cnt, fn_cnt, sens, ppv, f1, mean_err_ms);
}
function _M0FP38ssyy661912moon__cardio3dsp21notch__filter_2einner(freq_hz, fs, q) {
  if (fs <= 0 || (freq_hz <= 0 || (freq_hz >= 0.5 * fs || q <= 0))) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "invalid notch parameters: freq=";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, freq_hz);
    const _p$2 = ", fs=";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    const _p$3 = ", q=";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, q);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const w0 = 6.2831853071795862 * freq_hz / fs;
  const cos_w0 = _M0FPC14math3cos(w0);
  const alpha = _M0FPC14math3sin(w0) / (2 * q);
  const norm = 1 / (1 + alpha);
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp6BiquadRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp6Biquad(norm, -2 * cos_w0 * norm, norm, -2 * cos_w0 * norm, (1 - alpha) * norm));
}
function _M0FP38ssyy661912moon__cardio3dsp18clean__ecg_2einner(signal, fs, lowcut_hz, highcut_hz, powerline_hz) {
  const _bind = _M0FP38ssyy661912moon__cardio3dsp21butterworth__bandpass(lowcut_hz, highcut_hz, fs);
  let sections;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    sections = _ok._0;
  } else {
    return _bind;
  }
  if (powerline_hz.$tag === 1) {
    const _Some = powerline_hz;
    const _pl = _Some._0;
    if (_pl > 0 && _pl < 0.5 * fs) {
      const _bind$2 = _M0FP38ssyy661912moon__cardio3dsp21notch__filter_2einner(_pl, fs, 30);
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(sections, _tmp);
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(_M0FP38ssyy661912moon__cardio3dsp13filtfilt__sos(sections, signal));
}
function _M0FP38ssyy661912moon__cardio3dsp15median__doubles(xs) {
  const n = xs.len;
  if (n === 0) {
    return 0;
  }
  const s = _M0MPC15array5Array4copyGdE(xs);
  _M0MPC15array5Array4sortGdE(s);
  if ((n & 1) === 1) {
    const _bind = n / 2 | 0;
    if (_bind < 0 || _bind >= s.len) {
      $panic();
    }
    return s.buf[_bind];
  } else {
    const _bind = (n / 2 | 0) - 1 | 0;
    if (_bind < 0 || _bind >= s.len) {
      $panic();
    }
    const _tmp = s.buf[_bind];
    const _bind$2 = n / 2 | 0;
    if (_bind$2 < 0 || _bind$2 >= s.len) {
      $panic();
    }
    return 0.5 * (_tmp + s.buf[_bind$2]);
  }
}
function _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, t_ms) {
  return _M0MPC16double6Double7to__int(_M0FPC16double5round(t_ms * fs / 1000));
}
function _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx) {
  const r_sign = _env._2;
  const iso = _env._1;
  const ecg = _env._0;
  if (idx < 0 || idx >= ecg.len) {
    $panic();
  }
  return (ecg.buf[idx] - iso) * r_sign;
}
function _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beat(ecg, r, fs, rr_next_samples) {
  const n = ecg.len;
  const _p = r - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 95) | 0;
  const iso_lo = _p < 0 ? 0 : _p >= n ? n - 1 | 0 : _p;
  const _p$2 = r - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 55) | 0;
  const iso_hi = _p$2 < 0 ? 0 : _p$2 >= n ? n - 1 | 0 : _p$2;
  const iso_win = new _M0TPB5ArrayGdE([], 0);
  let _tmp = iso_lo;
  while (true) {
    const i = _tmp;
    if (i <= iso_hi) {
      if (i < 0 || i >= ecg.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(iso_win, ecg.buf[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const iso = !(iso_win.len === 0) ? _M0FP38ssyy661912moon__cardio3dsp15median__doubles(iso_win) : 0;
  if (r < 0 || r >= ecg.len) {
    $panic();
  }
  const r_amp = ecg.buf[r] - iso;
  const r_sign = r_amp >= 0 ? 1 : -1;
  const _env = { _0: ecg, _1: iso, _2: r_sign };
  const _p$3 = r - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 45) | 0;
  const qrs_sl_lo = _p$3 < 0 ? 0 : _p$3 >= n ? n - 1 | 0 : _p$3;
  const _p$4 = r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 45) | 0;
  const qrs_sl_hi = _p$4 < 0 ? 0 : _p$4 >= n ? n - 1 | 0 : _p$4;
  let max_qrs_slope = 1e-006;
  let _tmp$2 = qrs_sl_lo + 1 | 0;
  while (true) {
    const idx = _tmp$2;
    if (idx <= qrs_sl_hi) {
      const sl = Math.abs(_M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx) - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx - 1 | 0));
      if (sl > max_qrs_slope) {
        max_qrs_slope = sl;
      }
      _tmp$2 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const flat_slope = 0.04 * max_qrs_slope;
  const _p$5 = r - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 55) | 0;
  const q_lo = _p$5 < 0 ? 0 : _p$5 >= n ? n - 1 | 0 : _p$5;
  const _p$6 = r - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 8) | 0;
  const q_hi = _p$6 < 0 ? 0 : _p$6 >= n ? n - 1 | 0 : _p$6;
  let q_peak = q_hi;
  let q_min = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, q_hi);
  let _tmp$3 = q_lo;
  while (true) {
    const i = _tmp$3;
    if (i <= q_hi) {
      const v = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, i);
      if (v < q_min) {
        q_min = v;
        q_peak = i;
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$7 = q_peak - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 35) | 0;
  const q_on_lim = _p$7 < 0 ? 0 : _p$7 >= n ? n - 1 | 0 : _p$7;
  const q_thresh = 0.1 * Math.abs(q_min) + 0.01;
  let q_onset = q_on_lim;
  let i = q_peak - 1 | 0;
  while (true) {
    if (i >= q_on_lim) {
      const sl = i > 0 ? Math.abs(_M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, i) - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, i - 1 | 0)) : 0;
      if (Math.abs(_M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, i)) <= q_thresh || (q_min < 0 && _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, i) >= 0 || sl <= flat_slope)) {
        q_onset = i;
        break;
      }
      i = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$8 = r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 8) | 0;
  const s_lo = _p$8 < 0 ? 0 : _p$8 >= n ? n - 1 | 0 : _p$8;
  const _p$9 = r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 65) | 0;
  const s_hi = _p$9 < 0 ? 0 : _p$9 >= n ? n - 1 | 0 : _p$9;
  let s_peak = s_lo;
  let s_min = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, s_lo);
  let _tmp$4 = s_lo;
  while (true) {
    const idx = _tmp$4;
    if (idx <= s_hi) {
      const v = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx);
      if (v < s_min) {
        s_min = v;
        s_peak = idx;
      }
      _tmp$4 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 85) | 0;
  const s_off_lim = _p$10 < 0 ? 0 : _p$10 >= n ? n - 1 | 0 : _p$10;
  const s_thresh = 0.1 * Math.abs(s_min) + 0.01;
  let s_offset;
  if ((s_peak + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 25) | 0) < s_off_lim) {
    const _p$11 = s_peak + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 25) | 0;
    s_offset = _p$11 < 0 ? 0 : _p$11 >= n ? n - 1 | 0 : _p$11;
  } else {
    s_offset = s_off_lim;
  }
  let j_start;
  if (s_peak < (r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 45) | 0)) {
    j_start = s_peak + 1 | 0;
  } else {
    const _p$11 = r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 20) | 0;
    j_start = _p$11 < 0 ? 0 : _p$11 >= n ? n - 1 | 0 : _p$11;
  }
  let flat_run = 0;
  let _tmp$5 = j_start;
  while (true) {
    const idx = _tmp$5;
    if (idx <= s_off_lim) {
      const v = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx);
      if (Math.abs(v) <= s_thresh || s_min < 0 && (idx > s_peak && v >= 0)) {
        s_offset = idx;
        break;
      }
      const sl = (idx + 1 | 0) < n ? Math.abs(_M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx + 1 | 0) - v) : 0;
      if (sl <= flat_slope) {
        flat_run = flat_run + 1 | 0;
        if (flat_run >= 3) {
          s_offset = idx - 2 | 0;
          break;
        }
      } else {
        flat_run = 0;
      }
      _tmp$5 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = r - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 240) | 0;
  const p_lo = _p$11 < 0 ? 0 : _p$11 >= n ? n - 1 | 0 : _p$11;
  const _p$12 = q_onset - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 12) | 0;
  const p_hi = _p$12 < 0 ? 0 : _p$12 >= n ? n - 1 | 0 : _p$12;
  let p_peak = p_lo;
  let p_best = -1e+300;
  if (p_lo <= p_hi) {
    let _tmp$6 = p_lo;
    while (true) {
      const idx = _tmp$6;
      if (idx <= p_hi) {
        const v = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx);
        if (v > p_best) {
          p_best = v;
          p_peak = idx;
        }
        _tmp$6 = idx + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _p$13 = p_peak - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 90) | 0;
  const p_on_lim = _p$13 < 0 ? 0 : _p$13 >= n ? n - 1 | 0 : _p$13;
  const p_thresh = 0.12 * Math.abs(p_best);
  let p_onset = p_on_lim;
  let j = p_peak - 1 | 0;
  while (true) {
    if (j >= p_on_lim) {
      if (Math.abs(_M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, j)) <= p_thresh) {
        p_onset = j;
        break;
      }
      j = j - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$14 = s_offset + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 50) | 0;
  const t_lo = _p$14 < 0 ? 0 : _p$14 >= n ? n - 1 | 0 : _p$14;
  const rr_cap = rr_next_samples > 0 ? r + _M0MPC16double6Double7to__int((rr_next_samples + 0) * 0.65) | 0 : r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 440) | 0;
  const t_hi_raw = (r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 440) | 0) < rr_cap ? r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 440) | 0 : rr_cap;
  const t_hi = t_hi_raw < 0 ? 0 : t_hi_raw >= n ? n - 1 | 0 : t_hi_raw;
  let t_peak = t_lo;
  let t_best_abs = -1;
  if (t_lo <= t_hi) {
    let _tmp$6 = t_lo;
    while (true) {
      const idx = _tmp$6;
      if (idx <= t_hi) {
        const a = Math.abs(_M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx));
        if (a > t_best_abs) {
          t_best_abs = a;
          t_peak = idx;
        }
        _tmp$6 = idx + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const t_val = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, t_peak);
  const t_sign = t_val >= 0 ? 1 : -1;
  const _p$15 = t_peak + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 10) | 0;
  const tail_lo = _p$15 < 0 ? 0 : _p$15 >= n ? n - 1 | 0 : _p$15;
  const tail_hi_raw = (t_peak + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 180) | 0) < (r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 540) | 0) ? t_peak + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 180) | 0 : r + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 540) | 0;
  const tail_hi = tail_hi_raw < 0 ? 0 : tail_hi_raw >= n ? n - 1 | 0 : tail_hi_raw;
  let max_desc_slope = 0;
  let infl_idx = tail_lo;
  if ((tail_lo + 1 | 0) < tail_hi) {
    let _tmp$6 = tail_lo + 1 | 0;
    while (true) {
      const idx = _tmp$6;
      if (idx < tail_hi) {
        const slope = (_M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx - 1 | 0) - _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, idx + 1 | 0)) * t_sign * 0.5;
        if (slope > max_desc_slope) {
          max_desc_slope = slope;
          infl_idx = idx;
        }
        _tmp$6 = idx + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let t_offset;
  if (max_desc_slope > 1e-006) {
    const y_infl = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN3valS3050(_env, infl_idx) * t_sign;
    const est = infl_idx + _M0MPC16double6Double7to__int(_M0FPC16double5round(y_infl / max_desc_slope)) | 0;
    const _p$16 = t_peak + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 20) | 0;
    const min_off = _p$16 < 0 ? 0 : _p$16 >= n ? n - 1 | 0 : _p$16;
    const max_off = tail_hi < 0 ? 0 : tail_hi >= n ? n - 1 | 0 : tail_hi;
    t_offset = est < min_off ? min_off : est > max_off ? max_off : est;
  } else {
    const _p$16 = t_peak + _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beatN2msS3049(fs, 80) | 0;
    t_offset = _p$16 < 0 ? 0 : _p$16 >= n ? n - 1 | 0 : _p$16;
  }
  const _tmp$6 = p_onset;
  const _tmp$7 = p_peak;
  const _tmp$8 = q_onset;
  const _tmp$9 = q_peak;
  const _tmp$10 = s_peak;
  const _tmp$11 = s_offset;
  const _tmp$12 = t_peak;
  const _p$16 = q_onset - p_onset | 0;
  const _tmp$13 = (_p$16 + 0) * 1000 / fs;
  const _p$17 = s_offset - q_onset | 0;
  const _tmp$14 = (_p$17 + 0) * 1000 / fs;
  const _p$18 = t_offset - q_onset | 0;
  return new _M0TP38ssyy661912moon__cardio3dsp13BeatFiducials(_tmp$6, _tmp$7, _tmp$8, _tmp$9, r, _tmp$10, _tmp$11, _tmp$12, t_offset, _tmp$13, _tmp$14, (_p$18 + 0) * 1000 / fs, Math.abs(r_amp));
}
function _M0FP38ssyy661912moon__cardio3dsp14delineate__ecg(ecg, r_peaks, fs) {
  if (fs <= 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "sampling frequency must be positive: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp17MorphologySummaryRP38ssyy661912moon__cardio3dsp8DspErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fdsp_2eDspError_2eInvalidParameter(_string_builder.val));
  }
  const n = ecg.len;
  const pre_s = _M0MPC16double6Double7to__int(_M0FPC16double5round(250 * fs / 1000));
  const post_s = _M0MPC16double6Double7to__int(_M0FPC16double5round(450 * fs / 1000));
  const tmpl_len = (pre_s + post_s | 0) + 1 | 0;
  const beats = new _M0TPB5ArrayGRP38ssyy661912moon__cardio3dsp13BeatFiducialsE([], 0);
  const prs = new _M0TPB5ArrayGdE([], 0);
  const qrss = new _M0TPB5ArrayGdE([], 0);
  const qts = new _M0TPB5ArrayGdE([], 0);
  const ramps = new _M0TPB5ArrayGdE([], 0);
  const rrs_sec = new _M0TPB5ArrayGdE([], 0);
  const tmpl_sum = _M0MPC15array5Array4makeGdE(tmpl_len, 0);
  let tmpl_cnt = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < r_peaks.len) {
      _L: {
        if (i < 0 || i >= r_peaks.len) {
          $panic();
        }
        const r = r_peaks.buf[i];
        if (i > 0) {
          const _bind = i - 1 | 0;
          if (_bind < 0 || _bind >= r_peaks.len) {
            $panic();
          }
          const dt_s = ((r - r_peaks.buf[_bind] | 0) + 0) / fs;
          if (dt_s >= 0.3 && dt_s <= 2) {
            _M0MPC15array5Array4pushGdE(rrs_sec, dt_s);
          }
        }
        if ((r - pre_s | 0) < 0 || (r + post_s | 0) >= n) {
          break _L;
        }
        let rr_next;
        if ((i + 1 | 0) < r_peaks.len) {
          const _bind = i + 1 | 0;
          if (_bind < 0 || _bind >= r_peaks.len) {
            $panic();
          }
          rr_next = r_peaks.buf[_bind] - r | 0;
        } else {
          rr_next = 0;
        }
        const bf = _M0FP38ssyy661912moon__cardio3dsp23delineate__single__beat(ecg, r, fs, rr_next);
        _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(beats, bf);
        if (bf.pr_ms >= 60 && bf.pr_ms <= 350) {
          _M0MPC15array5Array4pushGdE(prs, bf.pr_ms);
        }
        if (bf.qrs_ms >= 35 && bf.qrs_ms <= 220) {
          _M0MPC15array5Array4pushGdE(qrss, bf.qrs_ms);
        }
        if (bf.qt_ms >= 200 && bf.qt_ms <= 650) {
          _M0MPC15array5Array4pushGdE(qts, bf.qt_ms);
        }
        _M0MPC15array5Array4pushGdE(ramps, bf.r_amplitude_mv);
        let _tmp$2 = 0;
        while (true) {
          const k = _tmp$2;
          if (k < tmpl_len) {
            if (k < 0 || k >= tmpl_sum.len) {
              $panic();
            }
            const _tmp$3 = tmpl_sum.buf[k];
            const _bind = (r - pre_s | 0) + k | 0;
            if (_bind < 0 || _bind >= ecg.len) {
              $panic();
            }
            const _bind$2 = _tmp$3 + ecg.buf[_bind];
            if (k < 0 || k >= tmpl_sum.len) {
              $panic();
            }
            tmpl_sum.buf[k] = _bind$2;
            _tmp$2 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        tmpl_cnt = tmpl_cnt + 1 | 0;
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let average_beat;
  if (tmpl_cnt > 0) {
    const inv = 1 / (tmpl_cnt + 0);
    if (tmpl_len <= 0) {
      average_beat = new _M0TPB5ArrayGdE([], 0);
    } else {
      const _p = _M0MPC15array5Array20unsafe__make__uninitGdE(tmpl_len);
      let _tmp$2 = 0;
      while (true) {
        const _p$2 = _tmp$2;
        if (_p$2 < tmpl_len) {
          if (_p$2 < 0 || _p$2 >= tmpl_sum.len) {
            $panic();
          }
          const _p$3 = tmpl_sum.buf[_p$2] * inv;
          _p.buf[_p$2] = _p$3;
          _tmp$2 = _p$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      average_beat = _p;
    }
  } else {
    average_beat = new _M0TPB5ArrayGdE([], 0);
  }
  const med_pr = _M0FP38ssyy661912moon__cardio3dsp15median__doubles(prs);
  const med_qrs = _M0FP38ssyy661912moon__cardio3dsp15median__doubles(qrss);
  const med_qt = _M0FP38ssyy661912moon__cardio3dsp15median__doubles(qts);
  const med_r = _M0FP38ssyy661912moon__cardio3dsp15median__doubles(ramps);
  const med_rr_sec = !(rrs_sec.len === 0) ? _M0FP38ssyy661912moon__cardio3dsp15median__doubles(rrs_sec) : 1;
  const qtc_bazett = med_rr_sec > 0 ? med_qt / Math.sqrt(med_rr_sec) : med_qt;
  const qtc_fridericia = med_rr_sec > 0 ? med_qt / _M0FPC14math4cbrt(med_rr_sec) : med_qt;
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3dsp17MorphologySummaryRP38ssyy661912moon__cardio3dsp8DspErrorE2Ok(new _M0TP38ssyy661912moon__cardio3dsp17MorphologySummary(beats.len, med_pr, med_qrs, med_qt, qtc_bazett, qtc_fridericia, med_r, 250, 450, average_beat, beats));
}
function _M0IP38ssyy661912moon__cardio3hrv8HrvErrorPC15debug5Debug8to__repr(_x_253) {
  const _InsufficientData = _x_253;
  const _$42$arg_254 = _InsufficientData._0;
  return _M0MPC15debug4Repr4ctor("InsufficientData", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_254) }], 1));
}
function _M0FP38ssyy661912moon__cardio3hrv18percentile__sorted(sorted, q) {
  const n = sorted.len;
  if (n === 0) {
    return 0;
  }
  if (n === 1) {
    if (0 >= sorted.len) {
      $panic();
    }
    return sorted.buf[0];
  }
  const pos = q * ((n - 1 | 0) + 0);
  const lo = _M0MPC16double6Double7to__int(_M0FPC16double5floor(pos));
  const hi = (lo + 1 | 0) < n ? lo + 1 | 0 : n - 1 | 0;
  const frac = pos - (lo + 0);
  if (lo < 0 || lo >= sorted.len) {
    $panic();
  }
  const _tmp = sorted.buf[lo];
  if (hi < 0 || hi >= sorted.len) {
    $panic();
  }
  const _tmp$2 = sorted.buf[hi];
  if (lo < 0 || lo >= sorted.len) {
    $panic();
  }
  return _tmp + frac * (_tmp$2 - sorted.buf[lo]);
}
function _M0FP38ssyy661912moon__cardio3hrv11sample__std(xs, mean) {
  const n = xs.len;
  if (n < 2) {
    return 0;
  }
  let ss = 0;
  const _bind = xs.len;
  const _bind$2 = xs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      const d = x - mean;
      ss = ss + d * d;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Math.sqrt(ss / ((n - 1 | 0) + 0));
}
function _M0FP38ssyy661912moon__cardio3hrv18compute__geometric(sorted) {
  const n = sorted.len;
  if (n < 2) {
    return _M0FP38ssyy661912moon__cardio3hrv18compute__geometricN5tupleS3206;
  }
  if (0 >= sorted.len) {
    $panic();
  }
  const min_v = sorted.buf[0];
  const _bind = n - 1 | 0;
  if (_bind < 0 || _bind >= sorted.len) {
    $panic();
  }
  const max_v = sorted.buf[_bind];
  const n_bins = _M0MPC16double6Double7to__int(_M0FPC16double5floor((max_v - min_v) / 7.8125)) + 1 | 0;
  if (n_bins <= 1) {
    return _M0FP38ssyy661912moon__cardio3hrv18compute__geometricN5tupleS3207;
  }
  const hist = _M0MPC15array5Array4makeGdE(n_bins, 0);
  const _bind$2 = sorted.len;
  const _bind$3 = sorted.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const x = _bind$3[_];
      let b = _M0MPC16double6Double7to__int(_M0FPC16double5floor((x - min_v) / 7.8125));
      if (b >= n_bins) {
        b = n_bins - 1 | 0;
      }
      if (b < 0) {
        b = 0;
      }
      const _bind$4 = b;
      const _bind$5 = b;
      if (_bind$5 < 0 || _bind$5 >= hist.len) {
        $panic();
      }
      const _bind$6 = hist.buf[_bind$5] + 1;
      if (_bind$4 < 0 || _bind$4 >= hist.len) {
        $panic();
      }
      hist.buf[_bind$4] = _bind$6;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let mode_idx = 0;
  if (0 >= hist.len) {
    $panic();
  }
  let mode_h = hist.buf[0];
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < n_bins) {
      if (i < 0 || i >= hist.len) {
        $panic();
      }
      if (hist.buf[i] > mode_h) {
        if (i < 0 || i >= hist.len) {
          $panic();
        }
        mode_h = hist.buf[i];
        mode_idx = i;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const hti = mode_h > 0 ? (n + 0) / mode_h : 0;
  let best_sse = 1e+300;
  let best_left = 0;
  let best_right = n_bins - 1 | 0;
  const left_limit = mode_idx > 0 ? mode_idx - 1 | 0 : 0;
  const right_start = (mode_idx + 1 | 0) < n_bins ? mode_idx + 1 | 0 : n_bins - 1 | 0;
  let _tmp$3 = 0;
  while (true) {
    const l = _tmp$3;
    if (l <= left_limit) {
      let _tmp$4 = right_start;
      while (true) {
        const r = _tmp$4;
        if (r < n_bins) {
          let sse = 0;
          let _tmp$5 = 0;
          while (true) {
            const k = _tmp$5;
            if (k < n_bins) {
              const tri = k < l || k > r ? 0 : k === mode_idx ? mode_h : k < mode_idx ? (mode_idx === l ? 0 : mode_h * ((k - l | 0) + 0) / ((mode_idx - l | 0) + 0)) : r === mode_idx ? 0 : mode_h * ((r - k | 0) + 0) / ((r - mode_idx | 0) + 0);
              if (k < 0 || k >= hist.len) {
                $panic();
              }
              const diff = hist.buf[k] - tri;
              sse = sse + diff * diff;
              _tmp$5 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (sse < best_sse) {
            best_sse = sse;
            best_left = l;
            best_right = r;
          }
          _tmp$4 = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$3 = l + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tinn_ms = ((best_right - best_left | 0) + 0) * 7.8125;
  return { _0: hti, _1: tinn_ms };
}
function _M0FP38ssyy661912moon__cardio3hrv21compute__time__domain(nn_ms) {
  const n = nn_ms.len;
  if (n < 2) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "compute_time_domain requires at least 2 NN intervals, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv17TimeDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  let sum_nn = 0;
  const hrs = _M0MPC15array5Array13Array_2einnerGdE(n);
  let sum_hr = 0;
  let min_hr = 1e+300;
  let max_hr = -1e+300;
  const _bind = nn_ms.len;
  const _bind$2 = nn_ms.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      if (x <= 0 || x !== x) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "NN intervals must be strictly positive: ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, x);
        return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv17TimeDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
      }
      sum_nn = sum_nn + x;
      const hr = 60000 / x;
      _M0MPC15array5Array4pushGdE(hrs, hr);
      sum_hr = sum_hr + hr;
      if (hr < min_hr) {
        min_hr = hr;
      }
      if (hr > max_hr) {
        max_hr = hr;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const mean_nn = sum_nn / (n + 0);
  const sdnn = _M0FP38ssyy661912moon__cardio3hrv11sample__std(nn_ms, mean_nn);
  const mean_hr = sum_hr / (n + 0);
  const std_hr = _M0FP38ssyy661912moon__cardio3hrv11sample__std(hrs, mean_hr);
  const n_diff = n - 1 | 0;
  const diffs = _M0MPC15array5Array13Array_2einnerGdE(n_diff);
  let sum_diff = 0;
  let sum_sq_diff = 0;
  let nn50 = 0;
  let nn20 = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n_diff) {
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= nn_ms.len) {
        $panic();
      }
      const _tmp$3 = nn_ms.buf[_bind$3];
      if (i < 0 || i >= nn_ms.len) {
        $panic();
      }
      const d = _tmp$3 - nn_ms.buf[i];
      _M0MPC15array5Array4pushGdE(diffs, d);
      sum_diff = sum_diff + d;
      sum_sq_diff = sum_sq_diff + d * d;
      if (Math.abs(d) > 50) {
        nn50 = nn50 + 1 | 0;
      }
      if (Math.abs(d) > 20) {
        nn20 = nn20 + 1 | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rmssd = Math.sqrt(sum_sq_diff / (n_diff + 0));
  const mean_diff = sum_diff / (n_diff + 0);
  const sdsd = _M0FP38ssyy661912moon__cardio3hrv11sample__std(diffs, mean_diff);
  const pnn50 = 100 * (nn50 + 0) / (n_diff + 0);
  const pnn20 = 100 * (nn20 + 0) / (n_diff + 0);
  const sorted = _M0MPC15array5Array4copyGdE(nn_ms);
  _M0MPC15array5Array4sortGdE(sorted);
  const median_nn = _M0FP38ssyy661912moon__cardio3hrv18percentile__sorted(sorted, 0.5);
  const q25 = _M0FP38ssyy661912moon__cardio3hrv18percentile__sorted(sorted, 0.25);
  const q75 = _M0FP38ssyy661912moon__cardio3hrv18percentile__sorted(sorted, 0.75);
  const iqr_nn = q75 - q25;
  let abs_devs;
  if (n <= 0) {
    abs_devs = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGdE(n);
    let _tmp$3 = 0;
    while (true) {
      const _p$2 = _tmp$3;
      if (_p$2 < n) {
        if (_p$2 < 0 || _p$2 >= nn_ms.len) {
          $panic();
        }
        const _p$3 = Math.abs(nn_ms.buf[_p$2] - median_nn);
        _p.buf[_p$2] = _p$3;
        _tmp$3 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    abs_devs = _p;
  }
  _M0MPC15array5Array4sortGdE(abs_devs);
  const mad_nn = _M0FP38ssyy661912moon__cardio3hrv18percentile__sorted(abs_devs, 0.5);
  const _bind$3 = _M0FP38ssyy661912moon__cardio3hrv18compute__geometric(sorted);
  const _hti = _bind$3._0;
  const _tinn_ms = _bind$3._1;
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv17TimeDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(new _M0TP38ssyy661912moon__cardio3hrv17TimeDomainMetrics(n, mean_nn, sdnn, rmssd, sdsd, nn50, pnn50, nn20, pnn20, sdnn / mean_nn, rmssd / mean_nn, median_nn, mad_nn, iqr_nn, mean_hr, std_hr, min_hr, max_hr, _hti, _tinn_ms));
}
function _M0FP38ssyy661912moon__cardio3hrv30compute__stress__index_2einner(nn_ms, bin_width_ms) {
  const n = nn_ms.len;
  if (n < 2) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "compute_stress_index requires at least 2 NN intervals, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv13StressMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  const bw = bin_width_ms > 0 ? bin_width_ms : 50;
  if (0 >= nn_ms.len) {
    $panic();
  }
  let min_v = nn_ms.buf[0];
  if (0 >= nn_ms.len) {
    $panic();
  }
  let max_v = nn_ms.buf[0];
  const _bind = nn_ms.len;
  const _bind$2 = nn_ms.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      if (x <= 0 || x !== x) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "NN intervals must be strictly positive: ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, x);
        return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv13StressMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
      }
      if (x < min_v) {
        min_v = x;
      }
      if (x > max_v) {
        max_v = x;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const mxdmn_ms = max_v - min_v;
  const mxdmn_sec = mxdmn_ms / 1000;
  const n_bins = _M0MPC16double6Double7to__int(_M0FPC16double5floor(mxdmn_ms / bw)) + 1 | 0;
  const counts = _M0MPC15array5Array4makeGiE(n_bins, 0);
  const _bind$3 = nn_ms.len;
  const _bind$4 = nn_ms.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const x = _bind$4[_];
      let b = _M0MPC16double6Double7to__int(_M0FPC16double5floor((x - min_v) / bw));
      if (b < 0) {
        b = 0;
      } else {
        if (b >= n_bins) {
          b = n_bins - 1 | 0;
        }
      }
      const _bind$5 = b;
      const _bind$6 = b;
      if (_bind$6 < 0 || _bind$6 >= counts.len) {
        $panic();
      }
      const _bind$7 = counts.buf[_bind$6] + 1 | 0;
      if (_bind$5 < 0 || _bind$5 >= counts.len) {
        $panic();
      }
      counts.buf[_bind$5] = _bind$7;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let best_bin = 0;
  if (0 >= counts.len) {
    $panic();
  }
  let best_cnt = counts.buf[0];
  let _tmp$3 = 1;
  while (true) {
    const b = _tmp$3;
    if (b < n_bins) {
      if (b < 0 || b >= counts.len) {
        $panic();
      }
      if (counts.buf[b] > best_cnt) {
        if (b < 0 || b >= counts.len) {
          $panic();
        }
        best_cnt = counts.buf[b];
        best_bin = b;
      }
      _tmp$3 = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const raw_mo_ms = n_bins === 1 ? min_v : min_v + (best_bin + 0 + 0.5) * bw;
  const mo_sec = raw_mo_ms / 1000;
  const amo_percent = 100 * (best_cnt + 0) / (n + 0);
  const denom = 2 * mo_sec * mxdmn_sec;
  const si = denom > 1e-009 ? amo_percent / denom : 0;
  const si_sqrt = si > 0 ? Math.sqrt(si) : 0;
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv13StressMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(new _M0TP38ssyy661912moon__cardio3hrv13StressMetrics(mo_sec, amo_percent, mxdmn_sec, si, si_sqrt));
}
function _M0FP38ssyy661912moon__cardio3hrv23sample__entropy_2einner(xs, m, r_factor) {
  const n = xs.len;
  if (n <= (m + 2 | 0) || m < 1) {
    return 0;
  }
  let sum = 0;
  const _bind = xs.len;
  const _bind$2 = xs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      sum = sum + x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const mean = sum / (n + 0);
  const sd = _M0FP38ssyy661912moon__cardio3hrv11sample__std(xs, mean);
  const tol = r_factor * sd;
  if (tol <= 1e-012) {
    return 0;
  }
  const limit = n - m | 0;
  let count_m = 0;
  let count_m1 = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < limit) {
      let _tmp$3 = i + 1 | 0;
      while (true) {
        const j = _tmp$3;
        if (j < limit) {
          let match_m = true;
          let _tmp$4 = 0;
          while (true) {
            const k = _tmp$4;
            if (k < m) {
              const _bind$3 = i + k | 0;
              if (_bind$3 < 0 || _bind$3 >= xs.len) {
                $panic();
              }
              const _tmp$5 = xs.buf[_bind$3];
              const _bind$4 = j + k | 0;
              if (_bind$4 < 0 || _bind$4 >= xs.len) {
                $panic();
              }
              if (Math.abs(_tmp$5 - xs.buf[_bind$4]) > tol) {
                match_m = false;
                break;
              }
              _tmp$4 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (match_m) {
            count_m = count_m + 1 | 0;
            const _bind$3 = i + m | 0;
            if (_bind$3 < 0 || _bind$3 >= xs.len) {
              $panic();
            }
            const _tmp$5 = xs.buf[_bind$3];
            const _bind$4 = j + m | 0;
            if (_bind$4 < 0 || _bind$4 >= xs.len) {
              $panic();
            }
            if (Math.abs(_tmp$5 - xs.buf[_bind$4]) <= tol) {
              count_m1 = count_m1 + 1 | 0;
            }
          }
          _tmp$3 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count_m === 0 || count_m1 === 0 ? 0 : -_M0FPC14math2ln((count_m1 + 0) / (count_m + 0));
}
function _M0FP38ssyy661912moon__cardio3hrv23approx__entropy_2einnerN3phiS3352(_env, dim) {
  const xs = _env._2;
  const tol = _env._1;
  const n = _env._0;
  const cnt = (n - dim | 0) + 1 | 0;
  let sum_ln = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < cnt) {
      let matches = 0;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < cnt) {
          let ok = true;
          let _tmp$3 = 0;
          while (true) {
            const k = _tmp$3;
            if (k < dim) {
              const _bind = i + k | 0;
              if (_bind < 0 || _bind >= xs.len) {
                $panic();
              }
              const _tmp$4 = xs.buf[_bind];
              const _bind$2 = j + k | 0;
              if (_bind$2 < 0 || _bind$2 >= xs.len) {
                $panic();
              }
              if (Math.abs(_tmp$4 - xs.buf[_bind$2]) > tol) {
                ok = false;
                break;
              }
              _tmp$3 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (ok) {
            matches = matches + 1 | 0;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      sum_ln = sum_ln + _M0FPC14math2ln((matches + 0) / (cnt + 0));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sum_ln / (cnt + 0);
}
function _M0FP38ssyy661912moon__cardio3hrv23approx__entropy_2einner(xs, m, r_factor) {
  const n = xs.len;
  if (n <= (m + 2 | 0) || m < 1) {
    return 0;
  }
  let sum = 0;
  const _bind = xs.len;
  const _bind$2 = xs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      sum = sum + x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const mean = sum / (n + 0);
  const sd = _M0FP38ssyy661912moon__cardio3hrv11sample__std(xs, mean);
  const tol = r_factor * sd;
  if (tol <= 1e-012) {
    return 0;
  }
  const _env = { _0: n, _1: tol, _2: xs };
  return _M0FP38ssyy661912moon__cardio3hrv23approx__entropy_2einnerN3phiS3352(_env, m) - _M0FP38ssyy661912moon__cardio3hrv23approx__entropy_2einnerN3phiS3352(_env, m + 1 | 0);
}
function _M0FP38ssyy661912moon__cardio3hrv16dfa__fluctuation(profile, box_size) {
  const n = profile.len;
  const n_boxes = n / box_size | 0;
  if (n_boxes < 1 || box_size < 2) {
    return 0;
  }
  const k_f = box_size + 0;
  const mean_x = 0.5 * (k_f - 1);
  let sxx = 0;
  let _tmp = 0;
  while (true) {
    const j = _tmp;
    if (j < box_size) {
      const dx = j + 0 - mean_x;
      sxx = sxx + dx * dx;
      _tmp = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let sse_total = 0;
  const total_pts = Math.imul(n_boxes, box_size) | 0;
  let _tmp$2 = 0;
  while (true) {
    const b = _tmp$2;
    if (b < n_boxes) {
      const base = Math.imul(b, box_size) | 0;
      let mean_y = 0;
      let _tmp$3 = 0;
      while (true) {
        const j = _tmp$3;
        if (j < box_size) {
          const _tmp$4 = mean_y;
          const _bind = base + j | 0;
          if (_bind < 0 || _bind >= profile.len) {
            $panic();
          }
          mean_y = _tmp$4 + profile.buf[_bind];
          _tmp$3 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      mean_y = mean_y / k_f;
      let sxy = 0;
      let _tmp$4 = 0;
      while (true) {
        const j = _tmp$4;
        if (j < box_size) {
          const _tmp$5 = sxy;
          const _tmp$6 = j + 0 - mean_x;
          const _bind = base + j | 0;
          if (_bind < 0 || _bind >= profile.len) {
            $panic();
          }
          sxy = _tmp$5 + _tmp$6 * (profile.buf[_bind] - mean_y);
          _tmp$4 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const slope = sxx > 1e-015 ? sxy / sxx : 0;
      const intercept = mean_y - slope * mean_x;
      let _tmp$5 = 0;
      while (true) {
        const j = _tmp$5;
        if (j < box_size) {
          const fit = intercept + slope * (j + 0);
          const _bind = base + j | 0;
          if (_bind < 0 || _bind >= profile.len) {
            $panic();
          }
          const err = profile.buf[_bind] - fit;
          sse_total = sse_total + err * err;
          _tmp$5 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Math.sqrt(sse_total / (total_pts + 0));
}
function _M0FP38ssyy661912moon__cardio3hrv10ols__slope(xs, ys) {
  const n = xs.len;
  if (n < 2) {
    return 0;
  }
  let mx = 0;
  let my = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _tmp$2 = mx;
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      mx = _tmp$2 + xs.buf[i];
      const _tmp$3 = my;
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      my = _tmp$3 + ys.buf[i];
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  mx = mx / (n + 0);
  my = my / (n + 0);
  let num = 0;
  let den = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      const dx = xs.buf[i] - mx;
      const _tmp$3 = num;
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      num = _tmp$3 + dx * (ys.buf[i] - my);
      den = den + dx * dx;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return den > 1e-015 ? num / den : 0;
}
function _M0FP38ssyy661912moon__cardio3hrv13dfa__exponent(xs, min_box, max_box) {
  const n = xs.len;
  const eff_max = max_box <= (n / 4 | 0) ? max_box : n / 4 | 0;
  if (eff_max <= min_box || min_box < 4) {
    return 0;
  }
  let mean = 0;
  const _bind = xs.len;
  const _bind$2 = xs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      mean = mean + x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  mean = mean / (n + 0);
  const profile = _M0MPC15array5Array13Array_2einnerGdE(n);
  let acc = 0;
  const _bind$3 = xs.len;
  const _bind$4 = xs.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const x = _bind$4[_];
      acc = acc + (x - mean);
      _M0MPC15array5Array4pushGdE(profile, acc);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const log_n = new _M0TPB5ArrayGdE([], 0);
  const log_f = new _M0TPB5ArrayGdE([], 0);
  let _tmp$3 = min_box;
  while (true) {
    const box_sz = _tmp$3;
    if (box_sz <= eff_max) {
      const f = _M0FP38ssyy661912moon__cardio3hrv16dfa__fluctuation(profile, box_sz);
      if (f > 1e-012) {
        _M0MPC15array5Array4pushGdE(log_n, _M0FPC14math5log10(box_sz + 0));
        _M0MPC15array5Array4pushGdE(log_f, _M0FPC14math5log10(f));
      }
      _tmp$3 = box_sz + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP38ssyy661912moon__cardio3hrv10ols__slope(log_n, log_f);
}
function _M0FP38ssyy661912moon__cardio3hrv18compute__nonlinear(nn_ms) {
  const n = nn_ms.len;
  if (n < 3) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "compute_nonlinear requires at least 3 NN intervals, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv16NonlinearMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  let sum_nn = 0;
  const _bind = nn_ms.len;
  const _bind$2 = nn_ms.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      sum_nn = sum_nn + x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const mean_nn = sum_nn / (n + 0);
  const sdnn = _M0FP38ssyy661912moon__cardio3hrv11sample__std(nn_ms, mean_nn);
  const n_diff = n - 1 | 0;
  let diffs;
  if (n_diff <= 0) {
    diffs = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGdE(n_diff);
    let _tmp$2 = 0;
    while (true) {
      const _p$2 = _tmp$2;
      if (_p$2 < n_diff) {
        const _p$3 = _p$2 + 1 | 0;
        if (_p$3 < 0 || _p$3 >= nn_ms.len) {
          $panic();
        }
        const _tmp$3 = nn_ms.buf[_p$3];
        if (_p$2 < 0 || _p$2 >= nn_ms.len) {
          $panic();
        }
        const _p$4 = _tmp$3 - nn_ms.buf[_p$2];
        _p.buf[_p$2] = _p$4;
        _tmp$2 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    diffs = _p;
  }
  let sum_diff = 0;
  const _bind$3 = diffs.len;
  const _bind$4 = diffs.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const d = _bind$4[_];
      sum_diff = sum_diff + d;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sdsd = _M0FP38ssyy661912moon__cardio3hrv11sample__std(diffs, sum_diff / (n_diff + 0));
  const sd1_sq = 0.5 * sdsd * sdsd;
  const sd2_sq_raw = 2 * sdnn * sdnn - sd1_sq;
  const sd1 = Math.sqrt(sd1_sq);
  const sd2 = sd2_sq_raw > 0 ? Math.sqrt(sd2_sq_raw) : 0;
  const ratio = sd2 > 1e-012 ? sd1 / sd2 : 0;
  const area = 3.1415926535897931 * sd1 * sd2;
  const csi = sd1 > 1e-012 ? sd2 / sd1 : 0;
  const prod = 16 * sd1 * sd2;
  const cvi = prod > 1e-012 ? _M0FPC14math5log10(prod) : 0;
  const sampen = _M0FP38ssyy661912moon__cardio3hrv23sample__entropy_2einner(nn_ms, 2, 0.2);
  const apen = _M0FP38ssyy661912moon__cardio3hrv23approx__entropy_2einner(nn_ms, 2, 0.2);
  const alpha1 = _M0FP38ssyy661912moon__cardio3hrv13dfa__exponent(nn_ms, 4, 16);
  const alpha2 = _M0FP38ssyy661912moon__cardio3hrv13dfa__exponent(nn_ms, 16, 64);
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv16NonlinearMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(new _M0TP38ssyy661912moon__cardio3hrv16NonlinearMetrics(sd1, sd2, ratio, area, csi, cvi, sampen, apen, alpha1, alpha2));
}
function _M0FP38ssyy661912moon__cardio3hrv14summarize__psd(method_name, psd) {
  const vlf = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, 0.0033, 0.04);
  const lf = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, 0.04, 0.15);
  const hf = _M0FP38ssyy661912moon__cardio3dsp11band__power(psd, 0.15, 0.4);
  const total = vlf + lf + hf;
  const lf_plus_hf = lf + hf;
  const lf_hf = hf > 1e-012 ? lf / hf : 0;
  const lf_norm = lf_plus_hf > 1e-012 ? 100 * lf / lf_plus_hf : 0;
  const hf_norm = lf_plus_hf > 1e-012 ? 100 * hf / lf_plus_hf : 0;
  const vlf_peak = _M0FP38ssyy661912moon__cardio3dsp15peak__frequency(psd, 0.0033, 0.04);
  const lf_peak = _M0FP38ssyy661912moon__cardio3dsp15peak__frequency(psd, 0.04, 0.15);
  const hf_peak = _M0FP38ssyy661912moon__cardio3dsp15peak__frequency(psd, 0.15, 0.4);
  return new _M0TP38ssyy661912moon__cardio3hrv22FrequencyDomainMetrics(method_name, vlf, lf, hf, total, lf_hf, lf_norm, hf_norm, vlf_peak, lf_peak, hf_peak, psd);
}
function _M0FP38ssyy661912moon__cardio3hrv41compute__frequency__domain__welch_2einner(nn_ms, resample_fs) {
  if (nn_ms.len < 8) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "compute_frequency_domain_welch requires at least 8 NN intervals, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, nn_ms.len);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  const times = _M0FP38ssyy661912moon__cardio3dsp19rr__timestamps__sec(nn_ms);
  let uniform;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp31resample__cubic__spline_2einner(times, nn_ms, resample_fs);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        uniform = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _InvalidParameter = _try_err;
    const _msg = _InvalidParameter._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "resampling failed: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  const n = uniform.values.len;
  const nperseg = n >= 256 ? 256 : n;
  const nfft = _M0FP38ssyy661912moon__cardio3dsp20next__power__of__two((Math.imul(nperseg, 4) | 0) > 1024 ? Math.imul(nperseg, 4) | 0 : 1024);
  let psd;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp18welch__psd_2einner(uniform.values, resample_fs, nperseg, nfft);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        psd = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    const _InvalidParameter = _try_err$2;
    const _msg = _InvalidParameter._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Welch PSD failed: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(_M0FP38ssyy661912moon__cardio3hrv14summarize__psd("Welch", psd));
}
function _M0FP38ssyy661912moon__cardio3hrv40compute__frequency__domain__lomb_2einner(nn_ms, num_freqs) {
  if (nn_ms.len < 8) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "compute_frequency_domain_lomb requires at least 8 NN intervals, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, nn_ms.len);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  const times = _M0FP38ssyy661912moon__cardio3dsp19rr__timestamps__sec(nn_ms);
  let psd;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp26lomb__scargle__psd_2einner(times, nn_ms, 0.0033, 0.5, num_freqs);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        psd = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _InvalidParameter = _try_err;
    const _msg = _InvalidParameter._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Lomb-Scargle PSD failed: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(_M0FP38ssyy661912moon__cardio3hrv14summarize__psd("Lomb-Scargle", psd));
}
function _M0FP38ssyy661912moon__cardio3hrv38compute__frequency__domain__ar_2einner(nn_ms, resample_fs, order, nfft) {
  if (nn_ms.len < 8) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "compute_frequency_domain_ar requires at least 8 NN intervals, got ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, nn_ms.len);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  const times = _M0FP38ssyy661912moon__cardio3dsp19rr__timestamps__sec(nn_ms);
  let uniform;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp31resample__cubic__spline_2einner(times, nn_ms, resample_fs);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        uniform = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _InvalidParameter = _try_err;
    const _msg = _InvalidParameter._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "resampling failed: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  const max_order = uniform.values.len / 3 | 0;
  const eff_order = order <= max_order ? order : max_order >= 2 ? max_order : 2;
  let psd;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp21burg__ar__psd_2einner(uniform.values, resample_fs, eff_order, nfft);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        psd = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    const _InvalidParameter = _try_err$2;
    const _msg = _InvalidParameter._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Burg AR PSD failed: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE3Err(new _M0DTPC15error5Error59ssyy6619_2fmoon__cardio_2fhrv_2eHrvError_2eInsufficientData(_string_builder.val));
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "Burg-AR(";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, eff_order);
  const _p$2 = ")";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio3hrv22FrequencyDomainMetricsRP38ssyy661912moon__cardio3hrv8HrvErrorE2Ok(_M0FP38ssyy661912moon__cardio3hrv14summarize__psd(_string_builder.val, psd));
}
function _M0MP38ssyy661912moon__cardio5synth12EcgSimConfig15default_2einner(duration_sec, sampling_freq, mean_hr_bpm, lf_amp_ms, hf_amp_ms, baseline_wander_mv, powerline_mv, noise_std_mv, seed) {
  return new _M0TP38ssyy661912moon__cardio5synth12EcgSimConfig(sampling_freq, duration_sec, mean_hr_bpm, lf_amp_ms, 0.1, hf_amp_ms, 0.25, baseline_wander_mv, 0.2, powerline_mv, 50, noise_std_mv, seed);
}
function _M0MP38ssyy661912moon__cardio5synth3Rng3new(seed) {
  return new _M0TP38ssyy661912moon__cardio5synth3Rng(BigInt.asUintN(64, seed) === BigInt.asUintN(64, 0n) ? 11400714819323198485n : seed);
}
function _M0MP38ssyy661912moon__cardio5synth3Rng9next__u64(self) {
  self.state = BigInt.asUintN(64, self.state + 11400714819323198485n);
  let z = self.state;
  z = BigInt.asUintN(64, BigInt.asUintN(64, z ^ BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(30 & 63))) * 13787848793156543929n);
  z = BigInt.asUintN(64, BigInt.asUintN(64, z ^ BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(27 & 63))) * 10723151780598845931n);
  return BigInt.asUintN(64, z ^ BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(31 & 63)));
}
function _M0MP38ssyy661912moon__cardio5synth3Rng13next__uniform(self) {
  const u = $f64_convert_i64_u(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, _M0MP38ssyy661912moon__cardio5synth3Rng9next__u64(self)) >> BigInt(11 & 63)))) / 9007199254740992;
  return u <= 1e-015 ? 1e-015 : u;
}
function _M0MP38ssyy661912moon__cardio5synth3Rng14next__gaussian(self) {
  const u1 = _M0MP38ssyy661912moon__cardio5synth3Rng13next__uniform(self);
  const u2 = _M0MP38ssyy661912moon__cardio5synth3Rng13next__uniform(self);
  const r = Math.sqrt(-2 * _M0FPC14math2ln(u1));
  return r * _M0FPC14math3cos(6.2831853071795862 * u2);
}
function _M0FP38ssyy661912moon__cardio5synth8gaussian(dt, center, width, amp) {
  const z = (dt - center) / width;
  return amp * _M0FPC14math3exp(-0.5 * z * z);
}
function _M0FP38ssyy661912moon__cardio5synth11pqrst__wave(dt_sec) {
  return _M0FP38ssyy661912moon__cardio5synth8gaussian(dt_sec, -0.16, 0.025, 0.14) + _M0FP38ssyy661912moon__cardio5synth8gaussian(dt_sec, -0.024, 0.008, -0.15) + _M0FP38ssyy661912moon__cardio5synth8gaussian(dt_sec, 0, 0.009, 1.25) + _M0FP38ssyy661912moon__cardio5synth8gaussian(dt_sec, 0.026, 0.009, -0.28) + _M0FP38ssyy661912moon__cardio5synth8gaussian(dt_sec, 0.255, 0.048, 0.3);
}
function _M0FP38ssyy661912moon__cardio5synth13generate__ecg(config) {
  const fs = config.sampling_freq > 0 ? config.sampling_freq : 360;
  const n_samples = _M0MPC16double6Double7to__int(_M0FPC16double5round(config.duration_sec * fs));
  const samples = _M0MPC15array5Array4makeGdE(n_samples, 0);
  const rng = _M0MP38ssyy661912moon__cardio5synth3Rng3new(config.seed);
  const mean_rr = 60 / config.mean_hr_bpm;
  const beat_times = new _M0TPB5ArrayGdE([], 0);
  const true_r_peaks = new _M0TPB5ArrayGiE([], 0);
  let t_beat = 0.5;
  while (true) {
    if (t_beat < config.duration_sec - 0.35) {
      const idx = _M0MPC16double6Double7to__int(_M0FPC16double5round(t_beat * fs));
      if (idx >= 0 && idx < n_samples) {
        _M0MPC15array5Array4pushGdE(beat_times, (idx + 0) / fs);
        _M0MPC15array5Array4pushGiE(true_r_peaks, idx);
      }
      const lf = config.lf_amp_ms / 1000 * _M0FPC14math3sin(6.2831853071795862 * config.lf_freq_hz * t_beat);
      const hf = config.hf_amp_ms / 1000 * _M0FPC14math3sin(6.2831853071795862 * config.hf_freq_hz * t_beat);
      let next_rr = mean_rr + lf + hf;
      if (next_rr < 0.35) {
        next_rr = 0.35;
      }
      t_beat = t_beat + next_rr;
      continue;
    } else {
      break;
    }
  }
  const true_rr_ms = _M0MPC15array5Array13Array_2einnerGdE(beat_times.len > 1 ? beat_times.len - 1 | 0 : 0);
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < beat_times.len) {
      if (i < 0 || i >= beat_times.len) {
        $panic();
      }
      const _tmp$2 = beat_times.buf[i];
      const _bind = i - 1 | 0;
      if (_bind < 0 || _bind >= beat_times.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(true_rr_ms, (_tmp$2 - beat_times.buf[_bind]) * 1000);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const half_win = _M0MPC16double6Double7to__int(_M0FPC16double4ceil(0.45 * fs));
  let _tmp$2 = 0;
  while (true) {
    const b_idx = _tmp$2;
    if (b_idx < true_r_peaks.len) {
      if (b_idx < 0 || b_idx >= true_r_peaks.len) {
        $panic();
      }
      const r_idx = true_r_peaks.buf[b_idx];
      if (b_idx < 0 || b_idx >= beat_times.len) {
        $panic();
      }
      const r_t = beat_times.buf[b_idx];
      const start = (r_idx - half_win | 0) > 0 ? r_idx - half_win | 0 : 0;
      const end = (r_idx + half_win | 0) < (n_samples - 1 | 0) ? r_idx + half_win | 0 : n_samples - 1 | 0;
      let _tmp$3 = start;
      while (true) {
        const i = _tmp$3;
        if (i <= end) {
          const dt = (i + 0) / fs - r_t;
          if (i < 0 || i >= samples.len) {
            $panic();
          }
          const _bind = samples.buf[i] + _M0FP38ssyy661912moon__cardio5synth11pqrst__wave(dt);
          if (i < 0 || i >= samples.len) {
            $panic();
          }
          samples.buf[i] = _bind;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = b_idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const has_bw = config.baseline_wander_mv !== 0;
  const has_pl = config.powerline_mv !== 0;
  const has_noise = config.noise_std_mv > 0;
  if (has_bw || (has_pl || has_noise)) {
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < n_samples) {
        const t = (i + 0) / fs;
        let add = 0;
        if (has_bw) {
          add = add + config.baseline_wander_mv * _M0FPC14math3sin(6.2831853071795862 * config.baseline_freq_hz * t);
        }
        if (has_pl) {
          add = add + config.powerline_mv * _M0FPC14math3sin(6.2831853071795862 * config.powerline_freq_hz * t);
        }
        if (has_noise) {
          add = add + config.noise_std_mv * _M0MP38ssyy661912moon__cardio5synth3Rng14next__gaussian(rng);
        }
        if (i < 0 || i >= samples.len) {
          $panic();
        }
        const _bind = samples.buf[i] + add;
        if (i < 0 || i >= samples.len) {
          $panic();
        }
        samples.buf[i] = _bind;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0TP38ssyy661912moon__cardio5synth12SyntheticEcg(fs, samples, true_r_peaks, true_rr_ms);
}
function _M0FP38ssyy661912moon__cardio3viz4fmt2(v) {
  const scaled = _M0MPC16double6Double7to__int(_M0FPC16double5round(v * 100));
  const neg = scaled < 0;
  const abs_v = neg ? -scaled | 0 : scaled;
  const whole = abs_v / 100 | 0;
  const frac = abs_v % 100 | 0;
  const sign = neg ? "-" : "";
  let frac_str;
  if (frac < 10) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "0";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    frac_str = _string_builder.val;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    frac_str = _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, sign);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
  const _p = ".";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, frac_str);
  return _string_builder.val;
}
function _M0FP38ssyy661912moon__cardio3viz11escape__xml(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 38: {
          const _p = "&amp;";
          sb.val = `${sb.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          sb.val = `${sb.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          sb.val = `${sb.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          sb.val = `${sb.val}${_p$4}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einnerN6map__yS3630(_env, mv) {
  const plot_h = _env._2;
  const y_min = _env._1;
  const y_span = _env._0;
  return 40 + (1 - (mv - y_min.val) / y_span) * plot_h;
}
function _M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einner(samples, fs, r_peaks, start_sec, duration_sec, title, width, height) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const plot_w = width + 0 - 52 - 24;
  const plot_h = height + 0 - 40 - 36;
  const start_idx = start_sec > 0 ? _M0MPC16double6Double7to__int(_M0FPC16double5floor(start_sec * fs)) : 0;
  const end_idx_raw = _M0MPC16double6Double7to__int(_M0FPC16double4ceil((start_sec + duration_sec) * fs));
  const end_idx = end_idx_raw < samples.len ? end_idx_raw : samples.len;
  const y_min = new _M0TPB8MutLocalGdE(-1);
  let y_max = 1.5;
  let _tmp = start_idx;
  while (true) {
    const i = _tmp;
    if (i < end_idx) {
      if (i < 0 || i >= samples.len) {
        $panic();
      }
      const v = samples.buf[i];
      if (v - 0.15 < y_min.val) {
        y_min.val = _M0FPC16double5floor((v - 0.15) * 2) / 2;
      }
      if (v + 0.15 > y_max) {
        y_max = _M0FPC16double4ceil((v + 0.15) * 2) / 2;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const y_span = y_max > y_min.val ? y_max - y_min.val : 1;
  const dur = duration_sec > 0 ? duration_sec : 1;
  const _env = { _0: dur, _1: plot_w };
  const _env$2 = { _0: y_span, _1: y_min, _2: plot_h };
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$3 = "\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$4 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$5 = "\">\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = "  <rect width=\"100%\" height=\"100%\" fill=\"#fff9f9\" rx=\"8\"/>\n";
  sb.val = `${sb.val}${_p$7}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "  <text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
  const _p$9 = "\" y=\"24\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz11escape__xml(title));
  const _p$10 = "</text>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  const _p$11 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = "  <g stroke=\"#fbd5d5\" stroke-width=\"0.6\">\n";
  sb.val = `${sb.val}${_p$12}`;
  let t_grid = 0;
  while (true) {
    if (t_grid <= dur + 1e-006) {
      const _p$13 = t_grid;
      const _p$14 = _env._1;
      const _p$15 = _env._0;
      const gx = _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + _p$13 / _p$15 * _p$14);
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$16 = "    <line x1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx);
      const _p$17 = "\" y1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(40));
      const _p$18 = "\" x2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx);
      const _p$19 = "\" y2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(40 + plot_h));
      const _p$20 = "\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
      const _p$21 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$21}`;
      t_grid = t_grid + 0.04;
      continue;
    } else {
      break;
    }
  }
  let y_grid = y_min.val;
  while (true) {
    if (y_grid <= y_max + 1e-006) {
      const gy = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einnerN6map__yS3630(_env$2, y_grid));
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = "    <line x1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
      const _p$14 = "\" y1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gy);
      const _p$15 = "\" x2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + plot_w));
      const _p$16 = "\" y2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gy);
      const _p$17 = "\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      const _p$18 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$18}`;
      y_grid = y_grid + 0.1;
      continue;
    } else {
      break;
    }
  }
  const _p$13 = "  </g>\n";
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = "  <g stroke=\"#f3a6a6\" stroke-width=\"1.1\">\n";
  sb.val = `${sb.val}${_p$14}`;
  t_grid = 0;
  while (true) {
    if (t_grid <= dur + 1e-006) {
      const _p$15 = t_grid;
      const _p$16 = _env._1;
      const _p$17 = _env._0;
      const gx = _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + _p$15 / _p$17 * _p$16);
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$18 = "    <line x1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx);
      const _p$19 = "\" y1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(40));
      const _p$20 = "\" x2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx);
      const _p$21 = "\" y2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(40 + plot_h));
      const _p$22 = "\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
      const _p$23 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$23}`;
      t_grid = t_grid + 0.2;
      continue;
    } else {
      break;
    }
  }
  y_grid = y_min.val;
  while (true) {
    if (y_grid <= y_max + 1e-006) {
      const gy = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einnerN6map__yS3630(_env$2, y_grid));
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$15 = "    <line x1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
      const _p$16 = "\" y1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gy);
      const _p$17 = "\" x2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + plot_w));
      const _p$18 = "\" y2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gy);
      const _p$19 = "\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
      const _p$20 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$20}`;
      y_grid = y_grid + 0.5;
      continue;
    } else {
      break;
    }
  }
  const _p$15 = "  </g>\n";
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#4b5563\">\n";
  sb.val = `${sb.val}${_p$16}`;
  let sec_tick = 0;
  while (true) {
    if (sec_tick <= dur + 1e-006) {
      const _p$17 = sec_tick;
      const _p$18 = _env._1;
      const _p$19 = _env._0;
      const gx = _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + _p$17 / _p$19 * _p$18);
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "    <text x=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx);
      const _p$21 = "\" y=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(40 + plot_h + 16));
      const _p$22 = "\" text-anchor=\"middle\">";
      _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(start_sec + sec_tick));
      const _p$23 = "s</text>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$23}`;
      const _p$24 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$24}`;
      sec_tick = sec_tick + 1;
      continue;
    } else {
      break;
    }
  }
  let mv_tick = y_min.val;
  while (true) {
    if (mv_tick <= y_max + 1e-006) {
      const gy = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einnerN6map__yS3630(_env$2, mv_tick) + 3);
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$17 = "    <text x=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(46));
      const _p$18 = "\" y=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gy);
      const _p$19 = "\" text-anchor=\"end\">";
      _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(mv_tick));
      const _p$20 = "</text>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
      const _p$21 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$21}`;
      mv_tick = mv_tick + 0.5;
      continue;
    } else {
      break;
    }
  }
  const _p$17 = "  </g>\n";
  sb.val = `${sb.val}${_p$17}`;
  if (end_idx > start_idx) {
    const _p$18 = "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" points=\"";
    sb.val = `${sb.val}${_p$18}`;
    let _tmp$2 = start_idx;
    while (true) {
      const i = _tmp$2;
      if (i < end_idx) {
        const t_rel = (i + 0) / fs - start_sec;
        if (i > start_idx) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        }
        const _p$19 = _env._1;
        const _p$20 = _env._0;
        const _p$21 = _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + t_rel / _p$20 * _p$19);
        sb.val = `${sb.val}${_p$21}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        if (i < 0 || i >= samples.len) {
          $panic();
        }
        const _p$22 = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einnerN6map__yS3630(_env$2, samples.buf[i]));
        sb.val = `${sb.val}${_p$22}`;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$19 = "\"/>\n";
    sb.val = `${sb.val}${_p$19}`;
  }
  const _p$18 = "  <g fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.2\">\n";
  sb.val = `${sb.val}${_p$18}`;
  const _bind = r_peaks.len;
  const _bind$2 = r_peaks.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const r = _bind$2[_];
      if (r >= start_idx && r < end_idx) {
        const t_rel = (r + 0) / fs - start_sec;
        const _p$19 = _env._1;
        const _p$20 = _env._0;
        const cx = _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + t_rel / _p$20 * _p$19);
        if (r < 0 || r >= samples.len) {
          $panic();
        }
        const cy = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einnerN6map__yS3630(_env$2, samples.buf[r]));
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$21 = "    <circle cx=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, cx);
        const _p$22 = "\" cy=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, cy);
        const _p$23 = "\" r=\"4\"/>\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$23}`;
        const _p$24 = _string_builder$3.val;
        sb.val = `${sb.val}${_p$24}`;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$19 = "  </g>\n";
  sb.val = `${sb.val}${_p$19}`;
  const _p$20 = "</svg>\n";
  sb.val = `${sb.val}${_p$20}`;
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2mxS3699(_env, v) {
  const axis_min = _env._2;
  const span = _env._1;
  const plot = _env._0;
  return 56 + (v - axis_min) / span * plot;
}
function _M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2myS3700(_env, v) {
  const axis_min = _env._2;
  const span = _env._1;
  const plot = _env._0;
  return 56 + (1 - (v - axis_min) / span) * plot;
}
function _M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einner(nn_ms, nonlinear, title, size) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const plot = size + 0 - 112;
  let mean = 0;
  let lo = 1e+300;
  let hi = -1e+300;
  const _bind = nn_ms.len;
  const _bind$2 = nn_ms.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      mean = mean + x;
      if (x < lo) {
        lo = x;
      }
      if (x > hi) {
        hi = x;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!(nn_ms.len === 0)) {
    mean = mean / (nn_ms.len + 0);
  } else {
    lo = 600;
    hi = 1000;
    mean = 800;
  }
  const margin = (hi - lo) * 0.15 > 40 ? (hi - lo) * 0.15 : 40;
  const axis_min = _M0FPC16double5floor((lo - margin) / 50) * 50;
  const axis_max = _M0FPC16double4ceil((hi + margin) / 50) * 50;
  const span = axis_max > axis_min ? axis_max - axis_min : 100;
  const _env = { _0: plot, _1: span, _2: axis_min };
  const _env$2 = { _0: plot, _1: span, _2: axis_min };
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, size);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, size);
  const _p$3 = "\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, size);
  const _p$4 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, size);
  const _p$5 = "\">\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = "  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/>\n";
  sb.val = `${sb.val}${_p$7}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "  <text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz4fmt2(56));
  const _p$9 = "\" y=\"28\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#111827\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz11escape__xml(title));
  const _p$10 = "</text>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  const _p$11 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$11}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$12 = "  <rect x=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(56));
  const _p$13 = "\" y=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(56));
  const _p$14 = "\" width=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(plot));
  const _p$15 = "\" height=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(plot));
  const _p$16 = "\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
  const _p$17 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$17}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$18 = "  <line x1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2mxS3699(_env, axis_min)));
  const _p$19 = "\" y1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2myS3700(_env$2, axis_min)));
  const _p$20 = "\" x2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2mxS3699(_env, axis_max)));
  const _p$21 = "\" y2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2myS3700(_env$2, axis_max)));
  const _p$22 = "\" stroke=\"#94a3b8\" stroke-dasharray=\"5,4\"/>\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
  const _p$23 = _string_builder$4.val;
  sb.val = `${sb.val}${_p$23}`;
  const _p$24 = "  <g fill=\"#2563eb\" fill-opacity=\"0.55\">\n";
  sb.val = `${sb.val}${_p$24}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < (nn_ms.len - 1 | 0)) {
      if (i < 0 || i >= nn_ms.len) {
        $panic();
      }
      const cx = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2mxS3699(_env, nn_ms.buf[i]));
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= nn_ms.len) {
        $panic();
      }
      const cy = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2myS3700(_env$2, nn_ms.buf[_bind$3]));
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$25 = "    <circle cx=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, cx);
      const _p$26 = "\" cy=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, cy);
      const _p$27 = "\" r=\"2.6\"/>\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$27}`;
      const _p$28 = _string_builder$5.val;
      sb.val = `${sb.val}${_p$28}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$25 = "  </g>\n";
  sb.val = `${sb.val}${_p$25}`;
  const cx = _M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2mxS3699(_env, mean);
  const cy = _M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einnerN2myS3700(_env$2, mean);
  const rx = nonlinear.sd2_ms / span * plot;
  const ry = nonlinear.sd1_ms / span * plot;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$26 = "  <ellipse cx=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$26}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(cx));
  const _p$27 = "\" cy=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$27}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(cy));
  const _p$28 = "\" rx=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$28}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(rx));
  const _p$29 = "\" ry=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$29}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(ry));
  const _p$30 = "\" transform=\"rotate(-45 ";
  _string_builder$5.val = `${_string_builder$5.val}${_p$30}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(cx));
  const _p$31 = " ";
  _string_builder$5.val = `${_string_builder$5.val}${_p$31}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(cy));
  const _p$32 = ")\" fill=\"#0ea5e9\" fill-opacity=\"0.14\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$32}`;
  const _p$33 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$33}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$34 = "SD1=";
  _string_builder$6.val = `${_string_builder$6.val}${_p$34}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP38ssyy661912moon__cardio3viz4fmt2(nonlinear.sd1_ms));
  const _p$35 = "ms  SD2=";
  _string_builder$6.val = `${_string_builder$6.val}${_p$35}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP38ssyy661912moon__cardio3viz4fmt2(nonlinear.sd2_ms));
  const _p$36 = "ms  Ratio=";
  _string_builder$6.val = `${_string_builder$6.val}${_p$36}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP38ssyy661912moon__cardio3viz4fmt2(nonlinear.sd1_sd2_ratio));
  const badge = _string_builder$6.val;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$37 = "  <text x=\"";
  _string_builder$7.val = `${_string_builder$7.val}${_p$37}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP38ssyy661912moon__cardio3viz4fmt2(64));
  const _p$38 = "\" y=\"";
  _string_builder$7.val = `${_string_builder$7.val}${_p$38}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP38ssyy661912moon__cardio3viz4fmt2(74));
  const _p$39 = "\" font-family=\"monospace\" font-size=\"11\" fill=\"#0f172a\">";
  _string_builder$7.val = `${_string_builder$7.val}${_p$39}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, badge);
  const _p$40 = "</text>\n";
  _string_builder$7.val = `${_string_builder$7.val}${_p$40}`;
  const _p$41 = _string_builder$7.val;
  sb.val = `${sb.val}${_p$41}`;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$42 = "  <text x=\"";
  _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP38ssyy661912moon__cardio3viz4fmt2(56 + plot * 0.5));
  const _p$43 = "\" y=\"";
  _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP38ssyy661912moon__cardio3viz4fmt2(size + 0 - 14));
  const _p$44 = "\" text-anchor=\"middle\" font-family=\"system-ui,sans-serif\" font-size=\"11\" fill=\"#475569\">NN_n (ms)</text>\n";
  _string_builder$8.val = `${_string_builder$8.val}${_p$44}`;
  const _p$45 = _string_builder$8.val;
  sb.val = `${sb.val}${_p$45}`;
  const _p$46 = "</svg>\n";
  sb.val = `${sb.val}${_p$46}`;
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einnerN2myS3751(_env, p) {
  const p_max = _env._1;
  const plot_h = _env._0;
  return 44 + (1 - p / p_max.val) * plot_h;
}
function _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einnerN20write__band__polygonS3752(_env, sb, f_lo, f_hi, fill) {
  const _env$2 = _env._4;
  const freqs = _env._3;
  const psd = _env._2;
  const plot_w = _env._1;
  const plot_h = _env._0;
  const pts = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let started = false;
  let first_x = 0;
  let last_x = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < freqs.len) {
      if (i < 0 || i >= freqs.len) {
        $panic();
      }
      const f = freqs.buf[i];
      if (f >= f_lo && f <= f_hi) {
        const x = 60 + f / 0.45 * plot_w;
        if (i < 0 || i >= psd.len) {
          $panic();
        }
        const y = _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einnerN2myS3751(_env$2, psd.buf[i]);
        if (!started) {
          first_x = x;
          started = true;
        }
        last_x = x;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3viz4fmt2(x));
        const _p = ",";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3viz4fmt2(y));
        const _p$2 = " ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _p$3 = _string_builder.val;
        pts.val = `${pts.val}${_p$3}`;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (started) {
    const base_y = _M0FP38ssyy661912moon__cardio3viz4fmt2(44 + plot_h);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "  <polygon fill=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, fill);
    const _p$2 = "\" fill-opacity=\"0.35\" points=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3viz4fmt2(first_x));
    const _p$3 = ",";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, base_y);
    const _p$4 = " ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, pts.val);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3viz4fmt2(last_x));
    const _p$5 = ",";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, base_y);
    const _p$6 = "\"/>\n";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    const _p$7 = _string_builder.val;
    sb.val = `${sb.val}${_p$7}`;
    return;
  } else {
    return;
  }
}
function _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einner(freq, title, width, height) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const plot_w = width + 0 - 60 - 24;
  const plot_h = height + 0 - 44 - 44;
  const freqs = freq.psd.freqs_hz;
  const psd = freq.psd.psd;
  const p_max = new _M0TPB8MutLocalGdE(1);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < freqs.len) {
      let _tmp$2;
      if (i < 0 || i >= freqs.len) {
        $panic();
      }
      if (freqs.buf[i] <= 0.45) {
        if (i < 0 || i >= psd.len) {
          $panic();
        }
        _tmp$2 = psd.buf[i] > p_max.val;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        if (i < 0 || i >= psd.len) {
          $panic();
        }
        p_max.val = psd.buf[i];
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  p_max.val = p_max.val * 1.12;
  const _env = { _0: plot_h, _1: p_max };
  const _env$2 = { _0: plot_h, _1: plot_w, _2: psd, _3: freqs, _4: _env };
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$3 = "\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$4 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$5 = "\">\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = "  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/>\n";
  sb.val = `${sb.val}${_p$7}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "  <text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz4fmt2(60));
  const _p$9 = "\" y=\"26\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#111827\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz11escape__xml(title));
  const _p$10 = " (";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz11escape__xml(freq.method_name));
  const _p$11 = ")</text>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
  const _p$12 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$12}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$13 = "  <rect x=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(60));
  const _p$14 = "\" y=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(44));
  const _p$15 = "\" width=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(plot_w));
  const _p$16 = "\" height=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(plot_h));
  const _p$17 = "\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
  const _p$18 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$18}`;
  _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einnerN20write__band__polygonS3752(_env$2, sb, 0.0033, 0.04, "#f59e0b");
  _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einnerN20write__band__polygonS3752(_env$2, sb, 0.04, 0.15, "#6366f1");
  _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einnerN20write__band__polygonS3752(_env$2, sb, 0.15, 0.4, "#14b8a6");
  const _p$19 = "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\" points=\"";
  sb.val = `${sb.val}${_p$19}`;
  let first = true;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < freqs.len) {
      if (i < 0 || i >= freqs.len) {
        $panic();
      }
      if (freqs.buf[i] <= 0.45) {
        if (!first) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        }
        first = false;
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        if (i < 0 || i >= freqs.len) {
          $panic();
        }
        const _p$20 = freqs.buf[i];
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(60 + _p$20 / 0.45 * plot_w));
        const _p$21 = ",";
        _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
        if (i < 0 || i >= psd.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einnerN2myS3751(_env, psd.buf[i])));
        const _p$22 = _string_builder$4.val;
        sb.val = `${sb.val}${_p$22}`;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$20 = "\"/>\n";
  sb.val = `${sb.val}${_p$20}`;
  let ticks_buf = [0, 0.04, 0.15, 0.25, 0.4];
  let ticks_len = 5;
  const _p$21 = "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#475569\">\n";
  sb.val = `${sb.val}${_p$21}`;
  const _bind = ticks_len;
  const _bind$2 = ticks_buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind) {
      const f = _bind$2[_];
      const gx = _M0FP38ssyy661912moon__cardio3viz4fmt2(60 + f / 0.45 * plot_w);
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$22 = "    <text x=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, gx);
      const _p$23 = "\" y=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(44 + plot_h + 16));
      const _p$24 = "\" text-anchor=\"middle\">";
      _string_builder$4.val = `${_string_builder$4.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(f));
      const _p$25 = "Hz</text>\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$25}`;
      const _p$26 = _string_builder$4.val;
      sb.val = `${sb.val}${_p$26}`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$22 = "  </g>\n";
  sb.val = `${sb.val}${_p$22}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$23 = "VLF=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(freq.vlf_ms2));
  const _p$24 = "  LF=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$24}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(freq.lf_ms2));
  const _p$25 = "  HF=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$25}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(freq.hf_ms2));
  const _p$26 = " ms2  LF/HF=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$26}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(freq.lf_hf_ratio));
  const legend = _string_builder$4.val;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$27 = "  <text x=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$27}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(60 + plot_w - 8));
  const _p$28 = "\" y=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$28}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(62));
  const _p$29 = "\" text-anchor=\"end\" font-family=\"monospace\" font-size=\"11\" fill=\"#0f172a\">";
  _string_builder$5.val = `${_string_builder$5.val}${_p$29}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, legend);
  const _p$30 = "</text>\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$30}`;
  const _p$31 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$31}`;
  const _p$32 = "</svg>\n";
  sb.val = `${sb.val}${_p$32}`;
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einnerN2myS3815(_env, v) {
  const y_span = _env._2;
  const y_min = _env._1;
  const plot_h = _env._0;
  return 40 + (1 - (v - y_min) / y_span) * plot_h;
}
function _M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einner(nn_ms, rejected_indices, title, width, height) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const plot_w = width + 0 - 58 - 24;
  const plot_h = height + 0 - 40 - 40;
  const n = nn_ms.len;
  const times = _M0FP38ssyy661912moon__cardio3dsp19rr__timestamps__sec(nn_ms);
  let t_max;
  let _tmp;
  if (n > 0) {
    const _bind = n - 1 | 0;
    if (_bind < 0 || _bind >= times.len) {
      $panic();
    }
    _tmp = times.buf[_bind] > 0;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = n - 1 | 0;
    if (_bind < 0 || _bind >= times.len) {
      $panic();
    }
    t_max = times.buf[_bind];
  } else {
    t_max = 1;
  }
  let mean = 0;
  let lo = 1e+300;
  let hi = -1e+300;
  const _bind = nn_ms.len;
  const _bind$2 = nn_ms.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const x = _bind$2[_];
      mean = mean + x;
      if (x < lo) {
        lo = x;
      }
      if (x > hi) {
        hi = x;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (n > 0) {
    mean = mean / (n + 0);
  } else {
    mean = 800;
    lo = 600;
    hi = 1000;
  }
  let ss = 0;
  const _bind$3 = nn_ms.len;
  const _bind$4 = nn_ms.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$3) {
      const x = _bind$4[_];
      const d = x - mean;
      ss = ss + d * d;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sd = n > 1 ? Math.sqrt(ss / ((n - 1 | 0) + 0)) : 0;
  const margin = (hi - lo) * 0.15 > 35 ? (hi - lo) * 0.15 : 35;
  const y_min = _M0FPC16double5floor((lo - margin) / 50) * 50;
  const y_max = _M0FPC16double4ceil((hi + margin) / 50) * 50;
  const y_span = y_max > y_min ? y_max - y_min : 100;
  const _env = { _0: t_max, _1: plot_w };
  const _env$2 = { _0: plot_h, _1: y_min, _2: y_span };
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$3 = "\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$4 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$5 = "\">\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = "  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/>\n";
  sb.val = `${sb.val}${_p$7}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "  <text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz4fmt2(58));
  const _p$9 = "\" y=\"25\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#111827\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz11escape__xml(title));
  const _p$10 = "</text>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  const _p$11 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$11}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$12 = "  <rect x=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(58));
  const _p$13 = "\" y=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(40));
  const _p$14 = "\" width=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(plot_w));
  const _p$15 = "\" height=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(plot_h));
  const _p$16 = "\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
  const _p$17 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$17}`;
  if (sd > 0) {
    const y_hi_band = _M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einnerN2myS3815(_env$2, mean + sd);
    const y_lo_band = _M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einnerN2myS3815(_env$2, mean - sd);
    const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$18 = "  <rect x=\"";
    _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(58));
    const _p$19 = "\" y=\"";
    _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(y_hi_band));
    const _p$20 = "\" width=\"";
    _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(plot_w));
    const _p$21 = "\" height=\"";
    _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(Math.abs(y_lo_band - y_hi_band)));
    const _p$22 = "\" fill=\"#0ea5e9\" fill-opacity=\"0.12\"/>\n";
    _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
    const _p$23 = _string_builder$4.val;
    sb.val = `${sb.val}${_p$23}`;
  }
  const y_mean = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einnerN2myS3815(_env$2, mean));
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$18 = "  <line x1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(58));
  const _p$19 = "\" y1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, y_mean);
  const _p$20 = "\" x2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(58 + plot_w));
  const _p$21 = "\" y2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, y_mean);
  const _p$22 = "\" stroke=\"#0284c7\" stroke-dasharray=\"5,4\" stroke-width=\"1.2\"/>\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
  const _p$23 = _string_builder$4.val;
  sb.val = `${sb.val}${_p$23}`;
  if (n > 0) {
    const _p$24 = "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" points=\"";
    sb.val = `${sb.val}${_p$24}`;
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$4;
      if (i < n) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        }
        const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        if (i < 0 || i >= times.len) {
          $panic();
        }
        const _p$25 = times.buf[i];
        const _p$26 = _env._1;
        const _p$27 = _env._0;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(58 + _p$25 / _p$27 * _p$26));
        const _p$28 = ",";
        _string_builder$5.val = `${_string_builder$5.val}${_p$28}`;
        if (i < 0 || i >= nn_ms.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einnerN2myS3815(_env$2, nn_ms.buf[i])));
        const _p$29 = _string_builder$5.val;
        sb.val = `${sb.val}${_p$29}`;
        _tmp$4 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$25 = "\"/>\n";
    sb.val = `${sb.val}${_p$25}`;
  }
  if (!(rejected_indices.len === 0)) {
    const _p$24 = "  <g fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1\">\n";
    sb.val = `${sb.val}${_p$24}`;
    const _bind$5 = rejected_indices.len;
    const _bind$6 = rejected_indices.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const idx = _bind$6[_];
        if (idx >= 0 && idx < n) {
          const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$25 = "    <circle cx=\"";
          _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
          if (idx < 0 || idx >= times.len) {
            $panic();
          }
          const _p$26 = times.buf[idx];
          const _p$27 = _env._1;
          const _p$28 = _env._0;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(58 + _p$26 / _p$28 * _p$27));
          const _p$29 = "\" cy=\"";
          _string_builder$5.val = `${_string_builder$5.val}${_p$29}`;
          if (idx < 0 || idx >= nn_ms.len) {
            $panic();
          }
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einnerN2myS3815(_env$2, nn_ms.buf[idx])));
          const _p$30 = "\" r=\"3.5\"/>\n";
          _string_builder$5.val = `${_string_builder$5.val}${_p$30}`;
          const _p$31 = _string_builder$5.val;
          sb.val = `${sb.val}${_p$31}`;
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$25 = "  </g>\n";
    sb.val = `${sb.val}${_p$25}`;
  }
  const _p$24 = "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#475569\">\n";
  sb.val = `${sb.val}${_p$24}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$25 = "    <text x=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
  const _p$26 = "\" y=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$26}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(44));
  const _p$27 = "\" text-anchor=\"end\">";
  _string_builder$5.val = `${_string_builder$5.val}${_p$27}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(y_max));
  const _p$28 = "</text>\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$28}`;
  const _p$29 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$29}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$30 = "    <text x=\"";
  _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
  const _p$31 = "\" y=\"";
  _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einnerN2myS3815(_env$2, mean) + 3));
  const _p$32 = "\" text-anchor=\"end\">";
  _string_builder$6.val = `${_string_builder$6.val}${_p$32}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP38ssyy661912moon__cardio3viz4fmt2(mean));
  const _p$33 = "</text>\n";
  _string_builder$6.val = `${_string_builder$6.val}${_p$33}`;
  const _p$34 = _string_builder$6.val;
  sb.val = `${sb.val}${_p$34}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$35 = "    <text x=\"";
  _string_builder$7.val = `${_string_builder$7.val}${_p$35}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
  const _p$36 = "\" y=\"";
  _string_builder$7.val = `${_string_builder$7.val}${_p$36}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP38ssyy661912moon__cardio3viz4fmt2(40 + plot_h));
  const _p$37 = "\" text-anchor=\"end\">";
  _string_builder$7.val = `${_string_builder$7.val}${_p$37}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP38ssyy661912moon__cardio3viz4fmt2(y_min));
  const _p$38 = "</text>\n";
  _string_builder$7.val = `${_string_builder$7.val}${_p$38}`;
  const _p$39 = _string_builder$7.val;
  sb.val = `${sb.val}${_p$39}`;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$40 = "    <text x=\"";
  _string_builder$8.val = `${_string_builder$8.val}${_p$40}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP38ssyy661912moon__cardio3viz4fmt2(58 + plot_w * 0.5));
  const _p$41 = "\" y=\"";
  _string_builder$8.val = `${_string_builder$8.val}${_p$41}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP38ssyy661912moon__cardio3viz4fmt2(height + 0 - 12));
  const _p$42 = "\" text-anchor=\"middle\">Time (0 – ";
  _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP38ssyy661912moon__cardio3viz4fmt2(t_max));
  const _p$43 = " s)</text>\n";
  _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
  const _p$44 = _string_builder$8.val;
  sb.val = `${sb.val}${_p$44}`;
  const _p$45 = "  </g>\n";
  sb.val = `${sb.val}${_p$45}`;
  const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$46 = "  <text x=\"";
  _string_builder$9.val = `${_string_builder$9.val}${_p$46}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP38ssyy661912moon__cardio3viz4fmt2(58 + plot_w - 8));
  const _p$47 = "\" y=\"";
  _string_builder$9.val = `${_string_builder$9.val}${_p$47}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP38ssyy661912moon__cardio3viz4fmt2(56));
  const _p$48 = "\" text-anchor=\"end\" font-family=\"monospace\" font-size=\"11\" fill=\"#0f172a\">Mean=";
  _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP38ssyy661912moon__cardio3viz4fmt2(mean));
  const _p$49 = "ms  SDNN=";
  _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP38ssyy661912moon__cardio3viz4fmt2(sd));
  const _p$50 = "ms  Beats=";
  _string_builder$9.val = `${_string_builder$9.val}${_p$50}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, n);
  const _p$51 = "</text>\n";
  _string_builder$9.val = `${_string_builder$9.val}${_p$51}`;
  const _p$52 = _string_builder$9.val;
  sb.val = `${sb.val}${_p$52}`;
  const _p$53 = "</svg>\n";
  sb.val = `${sb.val}${_p$53}`;
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2mxS3882(_env, t_ms) {
  const plot_w = _env._2;
  const total_ms = _env._1;
  const pre = _env._0;
  return 52 + (t_ms + pre) / total_ms * plot_w;
}
function _M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2myS3883(_env, mv) {
  const y_min = _env._2;
  const y_span = _env._1;
  const plot_h = _env._0;
  return 42 + (1 - (mv - y_min.val) / y_span) * plot_h;
}
function _M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einner(morph, title, width, height) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const plot_w = width + 0 - 52 - 24;
  const plot_h = height + 0 - 42 - 44;
  const tmpl = morph.average_beat;
  const m = tmpl.len;
  const pre = morph.template_pre_ms;
  const post = morph.template_post_ms;
  const total_ms = pre + post > 0 ? pre + post : 700;
  const y_min = new _M0TPB8MutLocalGdE(-0.6);
  let y_max = 1.4;
  const _bind = tmpl.len;
  const _bind$2 = tmpl.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v - 0.12 < y_min.val) {
        y_min.val = _M0FPC16double5floor((v - 0.12) * 5) / 5;
      }
      if (v + 0.15 > y_max) {
        y_max = _M0FPC16double4ceil((v + 0.15) * 5) / 5;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const y_span = y_max > y_min.val ? y_max - y_min.val : 1;
  const _env = { _0: pre, _1: total_ms, _2: plot_w };
  const _env$2 = { _0: plot_h, _1: y_span, _2: y_min };
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$3 = "\" width=\"";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$4 = "\" height=\"";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$5 = "\">\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = "  <rect width=\"100%\" height=\"100%\" fill=\"#fff9f9\" rx=\"8\"/>\n";
  sb.val = `${sb.val}${_p$7}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "  <text x=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
  const _p$9 = "\" y=\"25\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\">";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP38ssyy661912moon__cardio3viz11escape__xml(title));
  const _p$10 = " (n=";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, morph.beat_count);
  const _p$11 = ")</text>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
  const _p$12 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = "  <g stroke=\"#fbd5d5\" stroke-width=\"0.7\">\n";
  sb.val = `${sb.val}${_p$13}`;
  let tg = -_M0FPC16double5floor(pre / 40) * 40;
  while (true) {
    if (tg <= post + 1e-006) {
      const gx = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2mxS3882(_env, tg));
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "    <line x1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx);
      const _p$15 = "\" y1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(42));
      const _p$16 = "\" x2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx);
      const _p$17 = "\" y2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(42 + plot_h));
      const _p$18 = "\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      const _p$19 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$19}`;
      tg = tg + 40;
      continue;
    } else {
      break;
    }
  }
  let yg = y_min.val;
  while (true) {
    if (yg <= y_max + 1e-006) {
      const gy = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2myS3883(_env$2, yg));
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "    <line x1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(52));
      const _p$15 = "\" y1=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gy);
      const _p$16 = "\" x2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + plot_w));
      const _p$17 = "\" y2=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gy);
      const _p$18 = "\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      const _p$19 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$19}`;
      yg = yg + 0.2;
      continue;
    } else {
      break;
    }
  }
  const _p$14 = "  </g>\n";
  sb.val = `${sb.val}${_p$14}`;
  const x0 = _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2mxS3882(_env, 0));
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$15 = "  <line x1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, x0);
  const _p$16 = "\" y1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(42));
  const _p$17 = "\" x2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, x0);
  const _p$18 = "\" y2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP38ssyy661912moon__cardio3viz4fmt2(42 + plot_h));
  const _p$19 = "\" stroke=\"#ef4444\" stroke-dasharray=\"4,3\" stroke-width=\"1.1\"/>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
  const _p$20 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$20}`;
  if (m > 1) {
    const _p$21 = "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\" points=\"";
    sb.val = `${sb.val}${_p$21}`;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < m) {
        const t_ms = -pre + (i + 0) / ((m - 1 | 0) + 0) * total_ms;
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        }
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2mxS3882(_env, t_ms)));
        const _p$22 = ",";
        _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
        if (i < 0 || i >= tmpl.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2myS3883(_env$2, tmpl.buf[i])));
        const _p$23 = _string_builder$4.val;
        sb.val = `${sb.val}${_p$23}`;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = "\"/>\n";
    sb.val = `${sb.val}${_p$22}`;
  }
  const _p$21 = "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#4b5563\">\n";
  sb.val = `${sb.val}${_p$21}`;
  let _bind_buf = [-200, -100, 0, 100, 200, 300, 400];
  let _bind_len = 7;
  const _bind$3 = _bind_len;
  const _bind$4 = _bind_buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const tick = _bind$4[_];
      if (tick >= -pre && tick <= post) {
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$22 = "    <text x=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(_M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einnerN2mxS3882(_env, tick)));
        const _p$23 = "\" y=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(42 + plot_h + 15));
        const _p$24 = "\" text-anchor=\"middle\">";
        _string_builder$4.val = `${_string_builder$4.val}${_p$24}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _M0MPC16double6Double7to__int(tick));
        const _p$25 = "ms</text>\n";
        _string_builder$4.val = `${_string_builder$4.val}${_p$25}`;
        const _p$26 = _string_builder$4.val;
        sb.val = `${sb.val}${_p$26}`;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$22 = "  </g>\n";
  sb.val = `${sb.val}${_p$22}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$23 = "PR=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(morph.median_pr_ms));
  const _p$24 = "ms  QRS=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$24}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(morph.median_qrs_ms));
  const _p$25 = "ms  QT=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$25}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(morph.median_qt_ms));
  const _p$26 = "ms  QTcB=";
  _string_builder$4.val = `${_string_builder$4.val}${_p$26}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP38ssyy661912moon__cardio3viz4fmt2(morph.qtc_bazett_ms));
  const _p$27 = "ms";
  _string_builder$4.val = `${_string_builder$4.val}${_p$27}`;
  const badge = _string_builder$4.val;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$28 = "  <text x=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$28}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(52 + plot_w - 6));
  const _p$29 = "\" y=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$29}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP38ssyy661912moon__cardio3viz4fmt2(height + 0 - 10));
  const _p$30 = "\" text-anchor=\"end\" font-family=\"monospace\" font-size=\"10.5\" fill=\"#0f172a\">";
  _string_builder$5.val = `${_string_builder$5.val}${_p$30}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, badge);
  const _p$31 = "</text>\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$31}`;
  const _p$32 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$32}`;
  const _p$33 = "</svg>\n";
  sb.val = `${sb.val}${_p$33}`;
  return sb.val;
}
function _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__repr(_x_392) {
  switch (_x_392.$tag) {
    case 9: {
      const _InvalidHeader = _x_392;
      const _$42$arg_393 = _InvalidHeader._0;
      return _M0MPC15debug4Repr4ctor("InvalidHeader", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_393) }], 1));
    }
    case 8: {
      const _UnsupportedFormat = _x_392;
      const _$42$arg_394 = _UnsupportedFormat._0;
      return _M0MPC15debug4Repr4ctor("UnsupportedFormat", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_394) }], 1));
    }
    case 7: {
      const _InvalidSignalData = _x_392;
      const _$42$arg_395 = _InvalidSignalData._0;
      return _M0MPC15debug4Repr4ctor("InvalidSignalData", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_395) }], 1));
    }
    case 6: {
      const _ChecksumMismatch = _x_392;
      const _$42$arg_396 = _ChecksumMismatch._0;
      const _$42$arg_397 = _ChecksumMismatch._1;
      const _$42$arg_398 = _ChecksumMismatch._2;
      return _M0MPC15debug4Repr4ctor("ChecksumMismatch", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__reprN6constrS3943, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_396) }, { _0: _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__reprN6constrS3944, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_397) }, { _0: _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__reprN6constrS3945, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_398) }], 3));
    }
    default: {
      const _InvalidAnnotation = _x_392;
      const _$42$arg_399 = _InvalidAnnotation._0;
      return _M0MPC15debug4Repr4ctor("InvalidAnnotation", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_399) }], 1));
    }
  }
}
function _M0FP38ssyy661912moon__cardio4wfdb17compute__checksum(samples) {
  let sum = 0;
  const _bind = samples.len;
  const _bind$2 = samples.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const s = _bind$2[_];
      sum = sum + s & 65535;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sum >= 32768 ? sum - 65536 | 0 : sum;
}
function _M0FP38ssyy661912moon__cardio4wfdb24decode__format16_2einner(bytes, num_channels, num_samples, byte_offset) {
  if (num_channels <= 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("num_channels must be positive"));
  }
  if (byte_offset < 0 || byte_offset > bytes.length) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "byte_offset out of range: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, byte_offset);
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
  }
  const avail_bytes = bytes.length - byte_offset | 0;
  const bytes_per_frame = Math.imul(num_channels, 2) | 0;
  const max_frames = avail_bytes / bytes_per_frame | 0;
  let frames;
  if (num_samples > 0) {
    if (num_samples > max_frames) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "format 16 buffer too short: need ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_samples);
      const _p$2 = " frames, have ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_frames);
      return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
    }
    frames = num_samples;
  } else {
    frames = max_frames;
  }
  let channels;
  if (num_channels <= 0) {
    channels = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(num_channels);
    let _tmp = 0;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < num_channels) {
        const _p$3 = _M0MPC15array5Array13Array_2einnerGiE(frames);
        _p.buf[_p$2] = _p$3;
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    channels = _p;
  }
  let pos = byte_offset;
  let _tmp = 0;
  while (true) {
    const _f = _tmp;
    if (_f < frames) {
      let _tmp$2 = 0;
      while (true) {
        const c = _tmp$2;
        if (c < num_channels) {
          const _tmp$3 = pos;
          const lo = _tmp$3 >>> 0 < bytes.length ? bytes[_tmp$3] : $oob();
          const _tmp$4 = pos + 1 | 0;
          const hi = _tmp$4 >>> 0 < bytes.length ? bytes[_tmp$4] : $oob();
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _tmp$5 = channels.buf[c];
          const _p = lo | hi << 8;
          _M0MPC15array5Array4pushGiE(_tmp$5, _p >= 32768 ? _p - 65536 | 0 : _p);
          pos = pos + 2 | 0;
          _tmp$2 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(channels);
}
function _M0FP38ssyy661912moon__cardio4wfdb16encode__format16(channels) {
  if (channels.len === 0) {
    return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("cannot encode zero channels"));
  }
  if (0 >= channels.len) {
    $panic();
  }
  const frames = channels.buf[0].len;
  let _tmp = 1;
  while (true) {
    const c = _tmp;
    if (c < channels.len) {
      if (c < 0 || c >= channels.len) {
        $panic();
      }
      if (channels.buf[c].len !== frames) {
        return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("all channels must have equal sample counts"));
      }
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGyE(Math.imul(Math.imul(frames, channels.len) | 0, 2) | 0);
  let _tmp$2 = 0;
  while (true) {
    const f = _tmp$2;
    if (f < frames) {
      let _tmp$3 = 0;
      while (true) {
        const c = _tmp$3;
        if (c < channels.len) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _bind = channels.buf[c];
          if (f < 0 || f >= _bind.len) {
            $panic();
          }
          const v = _bind.buf[f] & 65535;
          _M0MPC15array5Array4pushGyE(out, v & 255);
          _M0MPC15array5Array4pushGyE(out, v >> 8 & 255);
          _tmp$3 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len)));
}
function _M0FP38ssyy661912moon__cardio4wfdb24decode__format61_2einner(bytes, num_channels, num_samples, byte_offset) {
  if (num_channels <= 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("num_channels must be positive"));
  }
  if (byte_offset < 0 || byte_offset > bytes.length) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "byte_offset out of range: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, byte_offset);
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
  }
  const avail_bytes = bytes.length - byte_offset | 0;
  const max_frames = avail_bytes / (Math.imul(num_channels, 2) | 0) | 0;
  let frames;
  if (num_samples > 0) {
    if (num_samples > max_frames) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "format 61 buffer too short: need ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_samples);
      const _p$2 = " frames, have ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_frames);
      return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
    }
    frames = num_samples;
  } else {
    frames = max_frames;
  }
  let channels;
  if (num_channels <= 0) {
    channels = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(num_channels);
    let _tmp = 0;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < num_channels) {
        const _p$3 = _M0MPC15array5Array13Array_2einnerGiE(frames);
        _p.buf[_p$2] = _p$3;
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    channels = _p;
  }
  let pos = byte_offset;
  let _tmp = 0;
  while (true) {
    const _f = _tmp;
    if (_f < frames) {
      let _tmp$2 = 0;
      while (true) {
        const c = _tmp$2;
        if (c < num_channels) {
          const _tmp$3 = pos;
          const hi = _tmp$3 >>> 0 < bytes.length ? bytes[_tmp$3] : $oob();
          const _tmp$4 = pos + 1 | 0;
          const lo = _tmp$4 >>> 0 < bytes.length ? bytes[_tmp$4] : $oob();
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _tmp$5 = channels.buf[c];
          const _p = lo | hi << 8;
          _M0MPC15array5Array4pushGiE(_tmp$5, _p >= 32768 ? _p - 65536 | 0 : _p);
          pos = pos + 2 | 0;
          _tmp$2 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(channels);
}
function _M0FP38ssyy661912moon__cardio4wfdb24decode__format80_2einner(bytes, num_channels, num_samples, byte_offset) {
  if (num_channels <= 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("num_channels must be positive"));
  }
  if (byte_offset < 0 || byte_offset > bytes.length) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "byte_offset out of range: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, byte_offset);
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
  }
  const avail_bytes = bytes.length - byte_offset | 0;
  const max_frames = avail_bytes / num_channels | 0;
  let frames;
  if (num_samples > 0) {
    if (num_samples > max_frames) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "format 80 buffer too short: need ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_samples);
      const _p$2 = " frames, have ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_frames);
      return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
    }
    frames = num_samples;
  } else {
    frames = max_frames;
  }
  let channels;
  if (num_channels <= 0) {
    channels = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(num_channels);
    let _tmp = 0;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < num_channels) {
        const _p$3 = _M0MPC15array5Array13Array_2einnerGiE(frames);
        _p.buf[_p$2] = _p$3;
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    channels = _p;
  }
  let pos = byte_offset;
  let _tmp = 0;
  while (true) {
    const _f = _tmp;
    if (_f < frames) {
      let _tmp$2 = 0;
      while (true) {
        const c = _tmp$2;
        if (c < num_channels) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _tmp$3 = channels.buf[c];
          const _tmp$4 = pos;
          _M0MPC15array5Array4pushGiE(_tmp$3, (_tmp$4 >>> 0 < bytes.length ? bytes[_tmp$4] : $oob()) - 128 | 0);
          pos = pos + 1 | 0;
          _tmp$2 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(channels);
}
function _M0FP38ssyy661912moon__cardio4wfdb25decode__format212_2einner(bytes, num_channels, num_samples, byte_offset) {
  if (num_channels <= 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("num_channels must be positive"));
  }
  if (byte_offset < 0 || byte_offset > bytes.length) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "byte_offset out of range: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, byte_offset);
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
  }
  const avail_bytes = bytes.length - byte_offset | 0;
  const full_triples = avail_bytes / 3 | 0;
  const rem_bytes = avail_bytes % 3 | 0;
  const max_total_samples = (Math.imul(full_triples, 2) | 0) + (rem_bytes === 2 ? 1 : 0) | 0;
  const max_frames = max_total_samples / num_channels | 0;
  let frames;
  if (num_samples > 0) {
    if (num_samples > max_frames) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "format 212 buffer too short: need ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_samples);
      const _p$2 = " frames (";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, Math.imul(num_samples, num_channels) | 0);
      const _p$3 = " samples), have ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_total_samples);
      const _p$4 = " samples";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
    }
    frames = num_samples;
  } else {
    frames = max_frames;
  }
  const total_needed = Math.imul(frames, num_channels) | 0;
  const flat = _M0MPC15array5Array13Array_2einnerGiE(total_needed);
  let pos = byte_offset;
  let decoded = 0;
  while (true) {
    if (decoded < total_needed) {
      if ((decoded + 1 | 0) < total_needed) {
        const _tmp = pos;
        const b0 = _tmp >>> 0 < bytes.length ? bytes[_tmp] : $oob();
        const _tmp$2 = pos + 1 | 0;
        const b1 = _tmp$2 >>> 0 < bytes.length ? bytes[_tmp$2] : $oob();
        const _tmp$3 = pos + 2 | 0;
        const b2 = _tmp$3 >>> 0 < bytes.length ? bytes[_tmp$3] : $oob();
        const u0 = b0 | (b1 & 15) << 8;
        const u1 = b2 | (b1 & 240) << 4;
        _M0MPC15array5Array4pushGiE(flat, u0 >= 2048 ? u0 - 4096 | 0 : u0);
        _M0MPC15array5Array4pushGiE(flat, u1 >= 2048 ? u1 - 4096 | 0 : u1);
        pos = pos + 3 | 0;
        decoded = decoded + 2 | 0;
      } else {
        const _tmp = pos;
        const b0 = _tmp >>> 0 < bytes.length ? bytes[_tmp] : $oob();
        const _tmp$2 = pos + 1 | 0;
        const b1 = _tmp$2 >>> 0 < bytes.length ? bytes[_tmp$2] : $oob();
        const u0 = b0 | (b1 & 15) << 8;
        _M0MPC15array5Array4pushGiE(flat, u0 >= 2048 ? u0 - 4096 | 0 : u0);
        decoded = decoded + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  let channels;
  if (num_channels <= 0) {
    channels = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(num_channels);
    let _tmp = 0;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < num_channels) {
        const _p$3 = _M0MPC15array5Array13Array_2einnerGiE(frames);
        _p.buf[_p$2] = _p$3;
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    channels = _p;
  }
  let idx = 0;
  let _tmp = 0;
  while (true) {
    const _f = _tmp;
    if (_f < frames) {
      let _tmp$2 = 0;
      while (true) {
        const c = _tmp$2;
        if (c < num_channels) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _tmp$3 = channels.buf[c];
          const _bind = idx;
          if (_bind < 0 || _bind >= flat.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGiE(_tmp$3, flat.buf[_bind]);
          idx = idx + 1 | 0;
          _tmp$2 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(channels);
}
function _M0FP38ssyy661912moon__cardio4wfdb17encode__format212(channels) {
  if (channels.len === 0) {
    return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("cannot encode zero channels"));
  }
  if (0 >= channels.len) {
    $panic();
  }
  const frames = channels.buf[0].len;
  let _tmp = 1;
  while (true) {
    const c = _tmp;
    if (c < channels.len) {
      if (c < 0 || c >= channels.len) {
        $panic();
      }
      if (channels.buf[c].len !== frames) {
        return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("all channels must have equal sample counts"));
      }
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const total = Math.imul(frames, channels.len) | 0;
  const flat = _M0MPC15array5Array13Array_2einnerGiE(total);
  let _tmp$2 = 0;
  while (true) {
    const f = _tmp$2;
    if (f < frames) {
      let _tmp$3 = 0;
      while (true) {
        const c = _tmp$3;
        if (c < channels.len) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _bind = channels.buf[c];
          if (f < 0 || f >= _bind.len) {
            $panic();
          }
          const s = _bind.buf[f];
          if (s < -2048 || s > 2047) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "format 212 sample out of 12-bit signed range [-2048, 2047]: ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, s);
            return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
          }
          _M0MPC15array5Array4pushGiE(flat, s);
          _tmp$3 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGyE(Math.imul((total + 1 | 0) / 2 | 0, 3) | 0);
  let i = 0;
  while (true) {
    if (i < total) {
      const _bind = i;
      if (_bind < 0 || _bind >= flat.len) {
        $panic();
      }
      const v0 = flat.buf[_bind] & 4095;
      let v1;
      if ((i + 1 | 0) < total) {
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= flat.len) {
          $panic();
        }
        v1 = flat.buf[_bind$2] & 4095;
      } else {
        v1 = 0;
      }
      const b0 = v0 & 255;
      const b1 = v0 >> 8 & 15 | (v1 >> 8 & 15) << 4;
      const b2 = v1 & 255;
      _M0MPC15array5Array4pushGyE(out, b0 & 255);
      _M0MPC15array5Array4pushGyE(out, b1 & 255);
      if ((i + 1 | 0) < total) {
        _M0MPC15array5Array4pushGyE(out, b2 & 255);
      }
      i = i + 2 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len)));
}
function _M0FP38ssyy661912moon__cardio4wfdb16encode__format61(channels) {
  if (channels.len === 0) {
    return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("cannot encode zero channels"));
  }
  if (0 >= channels.len) {
    $panic();
  }
  const frames = channels.buf[0].len;
  let _tmp = 1;
  while (true) {
    const c = _tmp;
    if (c < channels.len) {
      if (c < 0 || c >= channels.len) {
        $panic();
      }
      if (channels.buf[c].len !== frames) {
        return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("all channels must have equal sample counts"));
      }
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGyE(Math.imul(Math.imul(frames, channels.len) | 0, 2) | 0);
  let _tmp$2 = 0;
  while (true) {
    const f = _tmp$2;
    if (f < frames) {
      let _tmp$3 = 0;
      while (true) {
        const c = _tmp$3;
        if (c < channels.len) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _bind = channels.buf[c];
          if (f < 0 || f >= _bind.len) {
            $panic();
          }
          const v = _bind.buf[f] & 65535;
          _M0MPC15array5Array4pushGyE(out, v >> 8 & 255);
          _M0MPC15array5Array4pushGyE(out, v & 255);
          _tmp$3 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len)));
}
function _M0FP38ssyy661912moon__cardio4wfdb16encode__format80(channels) {
  if (channels.len === 0) {
    return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("cannot encode zero channels"));
  }
  if (0 >= channels.len) {
    $panic();
  }
  const frames = channels.buf[0].len;
  let _tmp = 1;
  while (true) {
    const c = _tmp;
    if (c < channels.len) {
      if (c < 0 || c >= channels.len) {
        $panic();
      }
      if (channels.buf[c].len !== frames) {
        return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("all channels must have equal sample counts"));
      }
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGyE(Math.imul(frames, channels.len) | 0);
  let _tmp$2 = 0;
  while (true) {
    const f = _tmp$2;
    if (f < frames) {
      let _tmp$3 = 0;
      while (true) {
        const c = _tmp$3;
        if (c < channels.len) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _bind = channels.buf[c];
          if (f < 0 || f >= _bind.len) {
            $panic();
          }
          const s = _bind.buf[f];
          if (s < -128 || s > 127) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "format 80 sample out of signed 8-bit range [-128, 127]: ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, s);
            return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
          }
          _M0MPC15array5Array4pushGyE(out, (s + 128 | 0) & 255);
          _tmp$3 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len)));
}
function _M0FP38ssyy661912moon__cardio4wfdb24decode__format24_2einner(bytes, num_channels, num_samples, byte_offset) {
  if (num_channels <= 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("num_channels must be positive"));
  }
  if (byte_offset < 0 || byte_offset > bytes.length) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "byte_offset out of range: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, byte_offset);
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
  }
  const avail_bytes = bytes.length - byte_offset | 0;
  const max_frames = avail_bytes / (Math.imul(num_channels, 3) | 0) | 0;
  let frames;
  if (num_samples > 0) {
    if (num_samples > max_frames) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "format 24 buffer too short: need ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_samples);
      const _p$2 = " frames, have ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_frames);
      return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
    }
    frames = num_samples;
  } else {
    frames = max_frames;
  }
  let channels;
  if (num_channels <= 0) {
    channels = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(num_channels);
    let _tmp = 0;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < num_channels) {
        const _p$3 = _M0MPC15array5Array13Array_2einnerGiE(frames);
        _p.buf[_p$2] = _p$3;
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    channels = _p;
  }
  let pos = byte_offset;
  let _tmp = 0;
  while (true) {
    const _f = _tmp;
    if (_f < frames) {
      let _tmp$2 = 0;
      while (true) {
        const c = _tmp$2;
        if (c < num_channels) {
          const _tmp$3 = pos;
          const b0 = _tmp$3 >>> 0 < bytes.length ? bytes[_tmp$3] : $oob();
          const _tmp$4 = pos + 1 | 0;
          const b1 = _tmp$4 >>> 0 < bytes.length ? bytes[_tmp$4] : $oob();
          const _tmp$5 = pos + 2 | 0;
          const b2 = _tmp$5 >>> 0 < bytes.length ? bytes[_tmp$5] : $oob();
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _tmp$6 = channels.buf[c];
          const _p = b0 | b1 << 8 | b2 << 16;
          _M0MPC15array5Array4pushGiE(_tmp$6, _p >= 8388608 ? _p - 16777216 | 0 : _p);
          pos = pos + 3 | 0;
          _tmp$2 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(channels);
}
function _M0FP38ssyy661912moon__cardio4wfdb16encode__format24(channels) {
  if (channels.len === 0) {
    return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("cannot encode zero channels"));
  }
  if (0 >= channels.len) {
    $panic();
  }
  const frames = channels.buf[0].len;
  let _tmp = 1;
  while (true) {
    const c = _tmp;
    if (c < channels.len) {
      if (c < 0 || c >= channels.len) {
        $panic();
      }
      if (channels.buf[c].len !== frames) {
        return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("all channels must have equal sample counts"));
      }
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGyE(Math.imul(Math.imul(frames, channels.len) | 0, 3) | 0);
  let _tmp$2 = 0;
  while (true) {
    const f = _tmp$2;
    if (f < frames) {
      let _tmp$3 = 0;
      while (true) {
        const c = _tmp$3;
        if (c < channels.len) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _bind = channels.buf[c];
          if (f < 0 || f >= _bind.len) {
            $panic();
          }
          const s = _bind.buf[f];
          if (s < -8388608 || s > 8388607) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "format 24 sample out of 24-bit signed range [-8388608, 8388607]: ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, s);
            return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
          }
          const v = s & 16777215;
          _M0MPC15array5Array4pushGyE(out, v & 255);
          _M0MPC15array5Array4pushGyE(out, v >> 8 & 255);
          _M0MPC15array5Array4pushGyE(out, v >> 16 & 255);
          _tmp$3 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len)));
}
function _M0FP38ssyy661912moon__cardio4wfdb24decode__format32_2einner(bytes, num_channels, num_samples, byte_offset) {
  if (num_channels <= 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("num_channels must be positive"));
  }
  if (byte_offset < 0 || byte_offset > bytes.length) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "byte_offset out of range: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, byte_offset);
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
  }
  const avail_bytes = bytes.length - byte_offset | 0;
  const max_frames = avail_bytes / (Math.imul(num_channels, 4) | 0) | 0;
  let frames;
  if (num_samples > 0) {
    if (num_samples > max_frames) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "format 32 buffer too short: need ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_samples);
      const _p$2 = " frames, have ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_frames);
      return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData(_string_builder.val));
    }
    frames = num_samples;
  } else {
    frames = max_frames;
  }
  let channels;
  if (num_channels <= 0) {
    channels = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(num_channels);
    let _tmp = 0;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < num_channels) {
        const _p$3 = _M0MPC15array5Array13Array_2einnerGiE(frames);
        _p.buf[_p$2] = _p$3;
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    channels = _p;
  }
  let pos = byte_offset;
  let _tmp = 0;
  while (true) {
    const _f = _tmp;
    if (_f < frames) {
      let _tmp$2 = 0;
      while (true) {
        const c = _tmp$2;
        if (c < num_channels) {
          const _tmp$3 = pos;
          const b0 = _tmp$3 >>> 0 < bytes.length ? bytes[_tmp$3] : $oob();
          const _tmp$4 = pos + 1 | 0;
          const b1 = _tmp$4 >>> 0 < bytes.length ? bytes[_tmp$4] : $oob();
          const _tmp$5 = pos + 2 | 0;
          const b2 = _tmp$5 >>> 0 < bytes.length ? bytes[_tmp$5] : $oob();
          const _tmp$6 = pos + 3 | 0;
          const b3 = _tmp$6 >>> 0 < bytes.length ? bytes[_tmp$6] : $oob();
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGiE(channels.buf[c], b0 | b1 << 8 | b2 << 16 | b3 << 24);
          pos = pos + 4 | 0;
          _tmp$2 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(channels);
}
function _M0FP38ssyy661912moon__cardio4wfdb16encode__format32(channels) {
  if (channels.len === 0) {
    return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("cannot encode zero channels"));
  }
  if (0 >= channels.len) {
    $panic();
  }
  const frames = channels.buf[0].len;
  let _tmp = 1;
  while (true) {
    const c = _tmp;
    if (c < channels.len) {
      if (c < 0 || c >= channels.len) {
        $panic();
      }
      if (channels.buf[c].len !== frames) {
        return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("all channels must have equal sample counts"));
      }
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGyE(Math.imul(Math.imul(frames, channels.len) | 0, 4) | 0);
  let _tmp$2 = 0;
  while (true) {
    const f = _tmp$2;
    if (f < frames) {
      let _tmp$3 = 0;
      while (true) {
        const c = _tmp$3;
        if (c < channels.len) {
          if (c < 0 || c >= channels.len) {
            $panic();
          }
          const _bind = channels.buf[c];
          if (f < 0 || f >= _bind.len) {
            $panic();
          }
          const v = _bind.buf[f];
          _M0MPC15array5Array4pushGyE(out, v & 255);
          _M0MPC15array5Array4pushGyE(out, v >> 8 & 255);
          _M0MPC15array5Array4pushGyE(out, v >> 16 & 255);
          _M0MPC15array5Array4pushGyE(out, v >> 24 & 255);
          _tmp$3 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGzRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len)));
}
function _M0FP38ssyy661912moon__cardio4wfdb12ascii__lower(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >= 65 && code <= 90) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, code + 32 | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0MP38ssyy661912moon__cardio4wfdb12RecordHeader13find__channel(self, name) {
  const target = _M0FP38ssyy661912moon__cardio4wfdb12ascii__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(name, 0, name.length), undefined)));
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.signals.len) {
      const _bind = self.signals;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _bind$2 = _bind.buf[i].description;
      if (_M0FP38ssyy661912moon__cardio4wfdb12ascii__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length), undefined))) === target) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP38ssyy661912moon__cardio4wfdb10SignalSpec17adc__to__physical(self, sample) {
  const effective_gain = self.gain === 0 ? 200 : self.gain;
  return ((sample - self.baseline | 0) + 0) / effective_gain;
}
function _M0FP38ssyy661912moon__cardio4wfdb23decode__signals_2einner(header, dat_bytes, verify_checksum) {
  const num_channels = header.signals.len;
  if (num_channels === 0) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("header declares zero signals"));
  }
  const _bind = header.signals;
  if (0 >= _bind.len) {
    $panic();
  }
  const fmt = _bind.buf[0].format;
  const _bind$2 = header.signals;
  if (0 >= _bind$2.len) {
    $panic();
  }
  const offset = _bind$2.buf[0].byte_offset;
  let _tmp = 1;
  while (true) {
    const c = _tmp;
    if (c < num_channels) {
      const _bind$3 = header.signals;
      if (c < 0 || c >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[c].format !== fmt) {
        return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("mixed formats across channels in single .dat buffer are not supported"));
      }
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let digital;
  switch (fmt) {
    case 16: {
      const _bind$3 = _M0FP38ssyy661912moon__cardio4wfdb24decode__format16_2einner(dat_bytes, num_channels, header.num_samples, offset);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        digital = _ok._0;
      } else {
        return _bind$3;
      }
      break;
    }
    case 24: {
      const _bind$4 = _M0FP38ssyy661912moon__cardio4wfdb24decode__format24_2einner(dat_bytes, num_channels, header.num_samples, offset);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        digital = _ok._0;
      } else {
        return _bind$4;
      }
      break;
    }
    case 32: {
      const _bind$5 = _M0FP38ssyy661912moon__cardio4wfdb24decode__format32_2einner(dat_bytes, num_channels, header.num_samples, offset);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        digital = _ok._0;
      } else {
        return _bind$5;
      }
      break;
    }
    case 61: {
      const _bind$6 = _M0FP38ssyy661912moon__cardio4wfdb24decode__format61_2einner(dat_bytes, num_channels, header.num_samples, offset);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        digital = _ok._0;
      } else {
        return _bind$6;
      }
      break;
    }
    case 80: {
      const _bind$7 = _M0FP38ssyy661912moon__cardio4wfdb24decode__format80_2einner(dat_bytes, num_channels, header.num_samples, offset);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        digital = _ok._0;
      } else {
        return _bind$7;
      }
      break;
    }
    case 212: {
      const _bind$8 = _M0FP38ssyy661912moon__cardio4wfdb25decode__format212_2einner(dat_bytes, num_channels, header.num_samples, offset);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        digital = _ok._0;
      } else {
        return _bind$8;
      }
      break;
    }
    default: {
      return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eUnsupportedFormat(fmt));
    }
  }
  if (verify_checksum) {
    let _tmp$2 = 0;
    while (true) {
      const c = _tmp$2;
      if (c < num_channels) {
        const _bind$9 = header.signals;
        if (c < 0 || c >= _bind$9.len) {
          $panic();
        }
        const expected = _bind$9.buf[c].checksum;
        if (expected !== 0) {
          if (c < 0 || c >= digital.len) {
            $panic();
          }
          const actual = _M0FP38ssyy661912moon__cardio4wfdb17compute__checksum(digital.buf[c]);
          if (actual !== expected) {
            return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error61ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eChecksumMismatch(c, expected, actual));
          }
        }
        _tmp$2 = c + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let physical;
  if (num_channels <= 0) {
    physical = new _M0TPB5ArrayGRPB5ArrayGdEE([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGdEE(num_channels);
    let _tmp$2 = 0;
    while (true) {
      const _p$2 = _tmp$2;
      if (_p$2 < num_channels) {
        const _p$3 = header.signals;
        if (_p$2 < 0 || _p$2 >= _p$3.len) {
          $panic();
        }
        const _p$4 = _p$3.buf[_p$2];
        if (_p$2 < 0 || _p$2 >= digital.len) {
          $panic();
        }
        const _p$5 = digital.buf[_p$2];
        const _p$6 = _p$5.len;
        let _p$7;
        if (_p$6 <= 0) {
          _p$7 = new _M0TPB5ArrayGdE([], 0);
        } else {
          const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p$6);
          let _tmp$3 = 0;
          while (true) {
            const _p$9 = _tmp$3;
            if (_p$9 < _p$6) {
              if (_p$9 < 0 || _p$9 >= _p$5.len) {
                $panic();
              }
              const _p$10 = _M0MP38ssyy661912moon__cardio4wfdb10SignalSpec17adc__to__physical(_p$4, _p$5.buf[_p$9]);
              _p$8.buf[_p$9] = _p$10;
              _tmp$3 = _p$9 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _p$7 = _p$8;
        }
        _p.buf[_p$2] = _p$7;
        _tmp$2 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    physical = _p;
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb10SignalDataRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(new _M0TP38ssyy661912moon__cardio4wfdb10SignalData(header, digital, physical));
}
function _M0MP38ssyy661912moon__cardio4wfdb10SignalSpec11new_2einner(file_name, format, gain, baseline, units, adc_res, adc_zero, init_value, checksum, block_size, samples_per_frame, skew, byte_offset, description) {
  return new _M0TP38ssyy661912moon__cardio4wfdb10SignalSpec(file_name, format, samples_per_frame, skew, byte_offset, gain === 0 ? 200 : gain, baseline, units, adc_res, adc_zero, init_value, checksum, block_size, description);
}
function _M0MP38ssyy661912moon__cardio4wfdb10SignalSpec17physical__to__adc(self, value) {
  const effective_gain = self.gain === 0 ? 200 : self.gain;
  return _M0MPC16double6Double7to__int(_M0FPC16double5round(value * effective_gain + (self.baseline + 0)));
}
function _M0FP38ssyy661912moon__cardio4wfdb22encode__record_2einner(record_name, sampling_freq, physical_channels, format, gain, baseline, descriptions, comments) {
  if (physical_channels.len === 0) {
    return new _M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("cannot encode empty record"));
  }
  if (0 >= physical_channels.len) {
    $panic();
  }
  const n_samples = physical_channels.buf[0].len;
  const n_ch = physical_channels.len;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, record_name);
  const _p = ".dat";
  _string_builder.val = `${_string_builder.val}${_p}`;
  const dat_name = _string_builder.val;
  let adc_res;
  switch (format) {
    case 80: {
      adc_res = 8;
      break;
    }
    case 212: {
      adc_res = 12;
      break;
    }
    case 24: {
      adc_res = 24;
      break;
    }
    case 32: {
      adc_res = 32;
      break;
    }
    default: {
      adc_res = 16;
    }
  }
  const digital = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  const specs = new _M0TPB5ArrayGRP38ssyy661912moon__cardio4wfdb10SignalSpecE([], 0);
  let _tmp = 0;
  while (true) {
    const c = _tmp;
    if (c < n_ch) {
      if (c < 0 || c >= physical_channels.len) {
        $panic();
      }
      if (physical_channels.buf[c].len !== n_samples) {
        return new _M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidSignalData("all channels must have equal length"));
      }
      let desc;
      if (c < descriptions.len) {
        if (c < 0 || c >= descriptions.len) {
          $panic();
        }
        desc = descriptions.buf[c];
      } else {
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "CH";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, c);
        desc = _string_builder$2.val;
      }
      const tmp_spec = _M0MP38ssyy661912moon__cardio4wfdb10SignalSpec11new_2einner(dat_name, format, gain, baseline, "mV", adc_res, baseline, 0, 0, 0, 1, 0, 0, desc);
      let dig;
      if (n_samples <= 0) {
        dig = new _M0TPB5ArrayGiE([], 0);
      } else {
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGiE(n_samples);
        let _tmp$2 = 0;
        while (true) {
          const _p$3 = _tmp$2;
          if (_p$3 < n_samples) {
            if (c < 0 || c >= physical_channels.len) {
              $panic();
            }
            const _p$4 = physical_channels.buf[c];
            if (_p$3 < 0 || _p$3 >= _p$4.len) {
              $panic();
            }
            const _p$5 = _M0MP38ssyy661912moon__cardio4wfdb10SignalSpec17physical__to__adc(tmp_spec, _p$4.buf[_p$3]);
            _p$2.buf[_p$3] = _p$5;
            _tmp$2 = _p$3 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        dig = _p$2;
      }
      let init_val;
      if (n_samples > 0) {
        if (0 >= dig.len) {
          $panic();
        }
        init_val = dig.buf[0];
      } else {
        init_val = baseline;
      }
      const csum = _M0FP38ssyy661912moon__cardio4wfdb17compute__checksum(dig);
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(digital, dig);
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(specs, _M0MP38ssyy661912moon__cardio4wfdb10SignalSpec11new_2einner(dat_name, format, gain, baseline, "mV", adc_res, baseline, init_val, csum, 0, 1, 0, 0, desc));
      _tmp = c + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let dat_bytes;
  switch (format) {
    case 16: {
      const _bind = _M0FP38ssyy661912moon__cardio4wfdb16encode__format16(digital);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        dat_bytes = _ok._0;
      } else {
        return _bind;
      }
      break;
    }
    case 24: {
      const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb16encode__format24(digital);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        dat_bytes = _ok._0;
      } else {
        return _bind$2;
      }
      break;
    }
    case 32: {
      const _bind$3 = _M0FP38ssyy661912moon__cardio4wfdb16encode__format32(digital);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        dat_bytes = _ok._0;
      } else {
        return _bind$3;
      }
      break;
    }
    case 61: {
      const _bind$4 = _M0FP38ssyy661912moon__cardio4wfdb16encode__format61(digital);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        dat_bytes = _ok._0;
      } else {
        return _bind$4;
      }
      break;
    }
    case 80: {
      const _bind$5 = _M0FP38ssyy661912moon__cardio4wfdb16encode__format80(digital);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        dat_bytes = _ok._0;
      } else {
        return _bind$5;
      }
      break;
    }
    case 212: {
      const _bind$6 = _M0FP38ssyy661912moon__cardio4wfdb17encode__format212(digital);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        dat_bytes = _ok._0;
      } else {
        return _bind$6;
      }
      break;
    }
    default: {
      return new _M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eUnsupportedFormat(format));
    }
  }
  const header = new _M0TP38ssyy661912moon__cardio4wfdb12RecordHeader(record_name, undefined, n_ch, sampling_freq, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, n_samples, undefined, undefined, specs, comments);
  return new _M0DTPC16result6ResultGURP38ssyy661912moon__cardio4wfdb12RecordHeaderzERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok({ _0: header, _1: dat_bytes });
}
function _M0FP38ssyy661912moon__cardio4wfdb14encode__record(record_name, sampling_freq, physical_channels, format$46$opt, gain$46$opt, baseline$46$opt, descriptions$46$opt, comments$46$opt) {
  let format;
  if (format$46$opt === undefined) {
    format = 16;
  } else {
    const _Some = format$46$opt;
    format = _Some;
  }
  let gain;
  if (gain$46$opt.$tag === 1) {
    const _Some = gain$46$opt;
    gain = _Some._0;
  } else {
    gain = 200;
  }
  let baseline;
  if (baseline$46$opt === undefined) {
    baseline = 0;
  } else {
    const _Some = baseline$46$opt;
    baseline = _Some;
  }
  let descriptions;
  if (descriptions$46$opt === undefined) {
    descriptions = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = descriptions$46$opt;
    descriptions = _Some;
  }
  let comments;
  if (comments$46$opt === undefined) {
    comments = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = comments$46$opt;
    comments = _Some;
  }
  return _M0FP38ssyy661912moon__cardio4wfdb22encode__record_2einner(record_name, sampling_freq, physical_channels, format, gain, baseline, descriptions, comments);
}
function _M0FP38ssyy661912moon__cardio4wfdb9split__ws(line) {
  const tokens = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = line.str;
  const _bind$2 = line.start;
  const _bind$3 = line.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 32 || (_decoded_char === 9 || _decoded_char === 13)) {
        if (!(buf.val === "")) {
          _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(tokens, buf.val);
          buf.val = "";
        }
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (!(buf.val === "")) {
    _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(tokens, buf.val);
  }
  return tokens;
}
function _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(s, context) {
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv18parse__int_2einner(s, 0);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGiRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_tmp);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "invalid integer in ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, context);
  const _p$2 = ": '";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, s);
  const _p$3 = "'";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  return new _M0DTPC16result6ResultGiRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
}
function _M0FP38ssyy661912moon__cardio4wfdb20parse__double__field(s, context) {
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGdRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(_tmp);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "invalid float in ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, context);
  const _p$2 = ": '";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, s);
  const _p$3 = "'";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  return new _M0DTPC16result6ResultGdRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
}
function _M0FP38ssyy661912moon__cardio4wfdb20parse__format__field(field) {
  let rest = new _M0TPC16string10StringView(field, 0, field.length);
  let byte_offset = 0;
  let skew = 0;
  let spf = 1;
  const _bind = _M0MPC16string10StringView11split__once(rest, _M0FP38ssyy661912moon__cardio4wfdb20parse__format__fieldN6recordS4304);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _lhs = _x._0;
    const _rhs = _x._1;
    const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_rhs, "format byte_offset");
    let _tmp;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp = _ok._0;
    } else {
      return _bind$2;
    }
    byte_offset = _tmp;
    rest = _lhs;
  }
  const _bind$2 = _M0MPC16string10StringView11split__once(rest, _M0FP38ssyy661912moon__cardio4wfdb20parse__format__fieldN6recordS4305);
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _x = _Some;
    const _lhs = _x._0;
    const _rhs = _x._1;
    const _bind$3 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_rhs, "format skew");
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    skew = _tmp;
    rest = _lhs;
  }
  const _bind$3 = _M0MPC16string10StringView11split__once(rest, _M0FP38ssyy661912moon__cardio4wfdb20parse__format__fieldN6recordS4306);
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _x = _Some;
    const _lhs = _x._0;
    const _rhs = _x._1;
    const _bind$4 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_rhs, "format samples_per_frame");
    let _tmp;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp = _ok._0;
    } else {
      return _bind$4;
    }
    spf = _tmp;
    if (spf <= 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "samples_per_frame must be positive: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, spf);
      return new _M0DTPC16result6ResultGUiiiiERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
    }
    rest = _lhs;
  }
  const _bind$4 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(rest, "signal format");
  let fmt;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    fmt = _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGUiiiiERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok({ _0: fmt, _1: spf, _2: skew, _3: byte_offset });
}
function _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__field(field) {
  let rest = new _M0TPC16string10StringView(field, 0, field.length);
  let units = "mV";
  let baseline_opt = undefined;
  const _bind = _M0MPC16string10StringView11split__once(rest, _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__fieldN6recordS4329);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _lhs = _x._0;
    const _rhs = _x._1;
    if (!((_rhs.end - _rhs.start | 0) === 0)) {
      units = _M0MPC16string10StringView9to__owned(_rhs);
    }
    rest = _lhs;
  }
  const _bind$2 = _M0MPC16string10StringView11split__once(rest, _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__fieldN6recordS4330);
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _x = _Some;
    const _lhs = _x._0;
    const _rhs = _x._1;
    const _bind$3 = _M0MPC16string10StringView11split__once(_rhs, _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__fieldN6recordS4331);
    if (_bind$3 === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "unclosed '(' in gain field: '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, field);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPC16result6ResultGUdOisERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
    } else {
      const _Some$2 = _bind$3;
      const _x$2 = _Some$2;
      const _b_str = _x$2._0;
      const _trailing = _x$2._1;
      if (!((_trailing.end - _trailing.start | 0) === 0)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "unexpected trailing characters in gain: '";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, field);
        const _p$2 = "'";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPC16result6ResultGUdOisERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
      }
      const _bind$4 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_b_str, "signal baseline");
      let _tmp;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp = _ok._0;
      } else {
        return _bind$4;
      }
      baseline_opt = _tmp;
      rest = _lhs;
    }
  }
  const _bind$3 = _M0FP38ssyy661912moon__cardio4wfdb20parse__double__field(rest, "signal gain");
  let raw_gain;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    raw_gain = _ok._0;
  } else {
    return _bind$3;
  }
  const gain = raw_gain === 0 ? 200 : raw_gain;
  return new _M0DTPC16result6ResultGUdOisERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok({ _0: gain, _1: baseline_opt, _2: units });
}
function _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__field(field) {
  const _bind = _M0MPC16string10StringView11split__once(new _M0TPC16string10StringView(field, 0, field.length), _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__fieldN6recordS4355);
  if (_bind === undefined) {
    const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb20parse__double__field(new _M0TPC16string10StringView(field, 0, field.length), "sampling frequency");
    let fs;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      fs = _ok._0;
    } else {
      return _bind$2;
    }
    if (fs <= 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "sampling frequency must be positive: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
      return new _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
    }
    return new _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok({ _0: fs, _1: _M0DTPC16option6OptionGdE4None__, _2: _M0DTPC16option6OptionGdE4None__ });
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _fs_str = _x._0;
    const _rhs = _x._1;
    const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb20parse__double__field(_fs_str, "sampling frequency");
    let fs;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      fs = _ok._0;
    } else {
      return _bind$2;
    }
    if (fs <= 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "sampling frequency must be positive: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, fs);
      return new _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
    }
    const _bind$3 = _M0MPC16string10StringView11split__once(_rhs, _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__fieldN6recordS4356);
    if (_bind$3 === undefined) {
      const _bind$4 = _M0FP38ssyy661912moon__cardio4wfdb20parse__double__field(_rhs, "counter frequency");
      let cf;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        cf = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok({ _0: fs, _1: new _M0DTPC16option6OptionGdE4Some(cf), _2: _M0DTPC16option6OptionGdE4None__ });
    } else {
      const _Some$2 = _bind$3;
      const _x$2 = _Some$2;
      const _cf_str = _x$2._0;
      const _bc_rest = _x$2._1;
      const _bind$4 = _M0MPC16string10StringView11split__once(_bc_rest, _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__fieldN6recordS4357);
      if (_bind$4 === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "unclosed '(' in frequency field: '";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, field);
        const _p$2 = "'";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
      } else {
        const _Some$3 = _bind$4;
        const _x$3 = _Some$3;
        const _bc_str = _x$3._0;
        const _trailing = _x$3._1;
        if (!((_trailing.end - _trailing.start | 0) === 0)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "unexpected trailing text in frequency field: '";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, field);
          const _p$2 = "'";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
        }
        const _bind$5 = _M0FP38ssyy661912moon__cardio4wfdb20parse__double__field(_cf_str, "counter frequency");
        let cf;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          cf = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP38ssyy661912moon__cardio4wfdb20parse__double__field(_bc_str, "base counter");
        let bc;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          bc = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGUdOdOdERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok({ _0: fs, _1: new _M0DTPC16option6OptionGdE4Some(cf), _2: new _M0DTPC16option6OptionGdE4Some(bc) });
      }
    }
  }
}
function _M0FP38ssyy661912moon__cardio4wfdb20extract__description(line) {
  let token_idx = 0;
  let in_token = false;
  const chars = _M0MPC16string10StringView9to__array(line);
  const n = chars.len;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      const is_ws = ch === 32 || (ch === 9 || ch === 13);
      if (is_ws) {
        in_token = false;
      } else {
        if (!in_token) {
          if (token_idx === 8) {
            const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            while (true) {
              if (i < n) {
                const _bind$2 = i;
                if (_bind$2 < 0 || _bind$2 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$2] !== 13) {
                  const _bind$3 = i;
                  if (_bind$3 < 0 || _bind$3 >= chars.len) {
                    $panic();
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$3]);
                }
                i = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$2 = buf.val;
            return _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length), undefined));
          }
          in_token = true;
          token_idx = token_idx + 1 | 0;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return "";
}
function _M0FP38ssyy661912moon__cardio4wfdb13parse__header(text) {
  const data_lines = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  const comments = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPC16string10StringView5split(new _M0TPC16string10StringView(text, 0, text.length), _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4398);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _raw_line = _Some;
      const trimmed = _M0MPC16string10StringView4trim(_raw_line, undefined);
      if ((trimmed.end - trimmed.start | 0) === 0) {
        continue;
      }
      if (_M0MPC16string10StringView11has__prefix(trimmed, _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4399)) {
        const after_hash = _M0MPC16string10StringView21clamped__view_2einner(trimmed, 1, undefined);
        const cleaned = _M0MPC16string10StringView11has__prefix(after_hash, _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4400) ? _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView21clamped__view_2einner(after_hash, 1, undefined)) : _M0MPC16string10StringView9to__owned(after_hash);
        _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(comments, cleaned);
      } else {
        _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(data_lines, trimmed);
      }
      continue;
    }
  }
  if (data_lines.len === 0) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader("empty WFDB header"));
  }
  if (0 >= data_lines.len) {
    $panic();
  }
  const rec_tokens = _M0FP38ssyy661912moon__cardio4wfdb9split__ws(data_lines.buf[0]);
  if (rec_tokens.len < 2) {
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader("record line must have at least record_name and num_signals"));
  }
  let record_name;
  let num_segments;
  _L: {
    if (0 >= rec_tokens.len) {
      $panic();
    }
    const _bind = _M0MPC16string10StringView11split__once(_M0MPC16string6String21clamped__view_2einner(rec_tokens.buf[0], 0, undefined), _M0FP38ssyy661912moon__cardio4wfdb13parse__headerN6recordS4401);
    if (_bind === undefined) {
      if (0 >= rec_tokens.len) {
        $panic();
      }
      record_name = rec_tokens.buf[0];
      num_segments = undefined;
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _name_sv = _x._0;
      const _seg_sv = _x._1;
      const _tmp = _M0MPC16string10StringView9to__owned(_name_sv);
      const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_seg_sv, "num_segments");
      let _tmp$2;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp$2 = _ok._0;
      } else {
        return _bind$2;
      }
      record_name = _tmp;
      num_segments = _tmp$2;
      break _L;
    }
  }
  if (1 >= rec_tokens.len) {
    $panic();
  }
  const _bind = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_M0MPC16string6String21clamped__view_2einner(rec_tokens.buf[1], 0, undefined), "num_signals");
  let num_signals;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    num_signals = _ok._0;
  } else {
    return _bind;
  }
  if (num_signals < 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "num_signals cannot be negative: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_signals);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
  }
  let _bind$2;
  if (rec_tokens.len >= 3) {
    if (2 >= rec_tokens.len) {
      $panic();
    }
    const _bind$3 = _M0FP38ssyy661912moon__cardio4wfdb18parse__freq__field(rec_tokens.buf[2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$2 = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    _bind$2 = { _0: 250, _1: _M0DTPC16option6OptionGdE4None__, _2: _M0DTPC16option6OptionGdE4None__ };
  }
  const _sampling_freq = _bind$2._0;
  const _counter_freq = _bind$2._1;
  const _base_counter = _bind$2._2;
  let num_samples;
  if (rec_tokens.len >= 4) {
    if (3 >= rec_tokens.len) {
      $panic();
    }
    const _bind$3 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_M0MPC16string6String21clamped__view_2einner(rec_tokens.buf[3], 0, undefined), "num_samples");
    let ns;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      ns = _ok._0;
    } else {
      return _bind$3;
    }
    if (ns < 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "num_samples cannot be negative: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, ns);
      return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
    }
    num_samples = ns;
  } else {
    num_samples = 0;
  }
  let base_time;
  if (rec_tokens.len >= 5) {
    if (4 >= rec_tokens.len) {
      $panic();
    }
    base_time = rec_tokens.buf[4];
  } else {
    base_time = undefined;
  }
  let base_date;
  if (rec_tokens.len >= 6) {
    if (5 >= rec_tokens.len) {
      $panic();
    }
    base_date = rec_tokens.buf[5];
  } else {
    base_date = undefined;
  }
  if ((data_lines.len - 1 | 0) < num_signals) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "expected ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, num_signals);
    const _p$2 = " signal specification lines, found ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, data_lines.len - 1 | 0);
    return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
  }
  const signals = new _M0TPB5ArrayGRP38ssyy661912moon__cardio4wfdb10SignalSpecE([], 0);
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < num_signals) {
      const _bind$3 = idx + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= data_lines.len) {
        $panic();
      }
      const line = data_lines.buf[_bind$3];
      const toks = _M0FP38ssyy661912moon__cardio4wfdb9split__ws(line);
      if (toks.len < 2) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "signal line ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
        const _p$2 = " must have at least file_name and format";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error58ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidHeader(_string_builder.val));
      }
      if (0 >= toks.len) {
        $panic();
      }
      const file_name = toks.buf[0];
      if (1 >= toks.len) {
        $panic();
      }
      const _bind$4 = _M0FP38ssyy661912moon__cardio4wfdb20parse__format__field(toks.buf[1]);
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _format = _bind$5._0;
      const _samples_per_frame = _bind$5._1;
      const _skew = _bind$5._2;
      const _byte_offset = _bind$5._3;
      let _bind$6;
      if (toks.len >= 3) {
        if (2 >= toks.len) {
          $panic();
        }
        const _bind$7 = _M0FP38ssyy661912moon__cardio4wfdb18parse__gain__field(toks.buf[2]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$6 = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        _bind$6 = { _0: 200, _1: undefined, _2: "mV" };
      }
      const _gain = _bind$6._0;
      const _baseline_opt = _bind$6._1;
      const _units = _bind$6._2;
      let adc_res;
      if (toks.len >= 4) {
        if (3 >= toks.len) {
          $panic();
        }
        const _bind$7 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_M0MPC16string6String21clamped__view_2einner(toks.buf[3], 0, undefined), "adc_res");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          adc_res = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        adc_res = 12;
      }
      let adc_zero;
      if (toks.len >= 5) {
        if (4 >= toks.len) {
          $panic();
        }
        const _bind$7 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_M0MPC16string6String21clamped__view_2einner(toks.buf[4], 0, undefined), "adc_zero");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          adc_zero = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        adc_zero = 0;
      }
      let baseline;
      if (_baseline_opt === undefined) {
        baseline = adc_zero;
      } else {
        const _Some = _baseline_opt;
        baseline = _Some;
      }
      let init_value;
      if (toks.len >= 6) {
        if (5 >= toks.len) {
          $panic();
        }
        const _bind$7 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_M0MPC16string6String21clamped__view_2einner(toks.buf[5], 0, undefined), "init_value");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          init_value = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        init_value = adc_zero;
      }
      let checksum;
      if (toks.len >= 7) {
        if (6 >= toks.len) {
          $panic();
        }
        const _bind$7 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_M0MPC16string6String21clamped__view_2einner(toks.buf[6], 0, undefined), "checksum");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          checksum = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        checksum = 0;
      }
      let block_size;
      if (toks.len >= 8) {
        if (7 >= toks.len) {
          $panic();
        }
        const _bind$7 = _M0FP38ssyy661912moon__cardio4wfdb17parse__int__field(_M0MPC16string6String21clamped__view_2einner(toks.buf[7], 0, undefined), "block_size");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          block_size = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        block_size = 0;
      }
      const description = _M0FP38ssyy661912moon__cardio4wfdb20extract__description(line);
      _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(signals, new _M0TP38ssyy661912moon__cardio4wfdb10SignalSpec(file_name, _format, _samples_per_frame, _skew, _byte_offset, _gain, baseline, _units, adc_res, adc_zero, init_value, checksum, block_size, description));
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38ssyy661912moon__cardio4wfdb12RecordHeaderRP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(new _M0TP38ssyy661912moon__cardio4wfdb12RecordHeader(record_name, num_segments, num_signals, _sampling_freq, _counter_freq, _base_counter, num_samples, base_time, base_date, signals, comments));
}
function _M0FP38ssyy661912moon__cardio4wfdb21format__double__clean(v) {
  const rounded = _M0FPC16double5round(v);
  return Math.abs(v - rounded) < 1e-009 && Math.abs(v) < 1e+012 ? _M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(rounded), 10) : String(v);
}
function _M0MP38ssyy661912moon__cardio4wfdb12RecordHeader15to__hea__string(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = self.record_name;
  sb.val = `${sb.val}${_p}`;
  const _bind = self.num_segments;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _seg = _Some;
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 47);
    const _p$2 = _M0MPC13int3Int18to__string_2einner(_seg, 10);
    sb.val = `${sb.val}${_p$2}`;
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
  const _p$2 = _M0MPC13int3Int18to__string_2einner(self.signals.len, 10);
  sb.val = `${sb.val}${_p$2}`;
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
  const _p$3 = _M0FP38ssyy661912moon__cardio4wfdb21format__double__clean(self.sampling_freq);
  sb.val = `${sb.val}${_p$3}`;
  const _bind$2 = self.counter_freq;
  if (_bind$2.$tag === 1) {
    const _Some = _bind$2;
    const _cf = _Some._0;
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 47);
    const _p$4 = _M0FP38ssyy661912moon__cardio4wfdb21format__double__clean(_cf);
    sb.val = `${sb.val}${_p$4}`;
    const _bind$3 = self.base_counter;
    if (_bind$3.$tag === 1) {
      const _Some$2 = _bind$3;
      const _bc = _Some$2._0;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 40);
      const _p$5 = _M0FP38ssyy661912moon__cardio4wfdb21format__double__clean(_bc);
      sb.val = `${sb.val}${_p$5}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
    }
  }
  _L: {
    _L$2: {
      if (self.num_samples > 0) {
        break _L$2;
      } else {
        const _bind$3 = self.base_time;
        if (_bind$3 === undefined) {
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
    const _p$4 = _M0MPC13int3Int18to__string_2einner(self.num_samples, 10);
    sb.val = `${sb.val}${_p$4}`;
  }
  const _bind$3 = self.base_time;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _bt = _Some;
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
    sb.val = `${sb.val}${_bt}`;
    const _bind$4 = self.base_date;
    if (_bind$4 === undefined) {
    } else {
      const _Some$2 = _bind$4;
      const _bd = _Some$2;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      sb.val = `${sb.val}${_bd}`;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 10);
  const _bind$4 = self.signals;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$5) {
      const sig = _bind$6[_];
      const _p$4 = sig.file_name;
      sb.val = `${sb.val}${_p$4}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _p$5 = _M0MPC13int3Int18to__string_2einner(sig.format, 10);
      sb.val = `${sb.val}${_p$5}`;
      if (sig.samples_per_frame !== 1) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 120);
        const _p$6 = _M0MPC13int3Int18to__string_2einner(sig.samples_per_frame, 10);
        sb.val = `${sb.val}${_p$6}`;
      }
      if (sig.skew !== 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 58);
        const _p$6 = _M0MPC13int3Int18to__string_2einner(sig.skew, 10);
        sb.val = `${sb.val}${_p$6}`;
      }
      if (sig.byte_offset !== 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 43);
        const _p$6 = _M0MPC13int3Int18to__string_2einner(sig.byte_offset, 10);
        sb.val = `${sb.val}${_p$6}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _p$6 = _M0FP38ssyy661912moon__cardio4wfdb21format__double__clean(sig.gain);
      sb.val = `${sb.val}${_p$6}`;
      if (sig.baseline !== sig.adc_zero) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 40);
        const _p$7 = _M0MPC13int3Int18to__string_2einner(sig.baseline, 10);
        sb.val = `${sb.val}${_p$7}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      }
      let _tmp$2;
      const _p$7 = sig.units;
      const _p$8 = "mV";
      if (!(_p$7 === _p$8)) {
        const _p$9 = sig.units;
        _tmp$2 = !(_p$9 === "");
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 47);
        const _p$9 = sig.units;
        sb.val = `${sb.val}${_p$9}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _p$9 = _M0MPC13int3Int18to__string_2einner(sig.adc_res, 10);
      sb.val = `${sb.val}${_p$9}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _p$10 = _M0MPC13int3Int18to__string_2einner(sig.adc_zero, 10);
      sb.val = `${sb.val}${_p$10}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _p$11 = _M0MPC13int3Int18to__string_2einner(sig.init_value, 10);
      sb.val = `${sb.val}${_p$11}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _p$12 = _M0MPC13int3Int18to__string_2einner(sig.checksum, 10);
      sb.val = `${sb.val}${_p$12}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _p$13 = _M0MPC13int3Int18to__string_2einner(sig.block_size, 10);
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = sig.description;
      if (!(_p$14 === "")) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
        const _p$15 = sig.description;
        sb.val = `${sb.val}${_p$15}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = self.comments;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$8) {
      const comment = _bind$9[_];
      const _p$4 = "# ";
      sb.val = `${sb.val}${_p$4}`;
      sb.val = `${sb.val}${comment}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 10);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio4wfdb18annotation__symbol(code) {
  switch (code) {
    case 1: {
      return "N";
    }
    case 2: {
      return "L";
    }
    case 3: {
      return "R";
    }
    case 4: {
      return "a";
    }
    case 5: {
      return "V";
    }
    case 6: {
      return "F";
    }
    case 7: {
      return "J";
    }
    case 8: {
      return "A";
    }
    case 9: {
      return "S";
    }
    case 10: {
      return "E";
    }
    case 11: {
      return "j";
    }
    case 12: {
      return "/";
    }
    case 13: {
      return "Q";
    }
    case 14: {
      return "~";
    }
    case 16: {
      return "|";
    }
    case 18: {
      return "s";
    }
    case 19: {
      return "T";
    }
    case 20: {
      return "*";
    }
    case 21: {
      return "D";
    }
    case 22: {
      return "\"";
    }
    case 23: {
      return "=";
    }
    case 24: {
      return "p";
    }
    case 25: {
      return "B";
    }
    case 26: {
      return "^";
    }
    case 27: {
      return "t";
    }
    case 28: {
      return "+";
    }
    case 29: {
      return "u";
    }
    case 30: {
      return "?";
    }
    case 31: {
      return "!";
    }
    case 32: {
      return "[";
    }
    case 33: {
      return "]";
    }
    case 34: {
      return "e";
    }
    case 35: {
      return "n";
    }
    case 37: {
      return "x";
    }
    case 38: {
      return "f";
    }
    case 39: {
      return "(";
    }
    case 40: {
      return ")";
    }
    case 41: {
      return "r";
    }
    default: {
      return "?";
    }
  }
}
function _M0FP38ssyy661912moon__cardio4wfdb14is__beat__code(code) {
  return code >= 1 && code <= 13 || (code === 25 || (code === 31 || (code === 34 || (code === 35 || (code === 38 || code === 41)))));
}
function _M0FP38ssyy661912moon__cardio4wfdb22is__normal__beat__code(code) {
  return code === 1 || (code === 2 || (code === 3 || (code === 11 || code === 34)));
}
function _M0FP38ssyy661912moon__cardio4wfdb19decode__annotations(bytes) {
  const anns = new _M0TPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationE([], 0);
  const len = bytes.length;
  let pos = 0;
  let cur_sample = 0;
  let cur_chan = 0;
  let cur_num = 0;
  while (true) {
    if ((pos + 1 | 0) < len) {
      const _tmp = pos;
      const lo = _tmp >>> 0 < bytes.length ? bytes[_tmp] : $oob();
      const _tmp$2 = pos + 1 | 0;
      const hi = _tmp$2 >>> 0 < bytes.length ? bytes[_tmp$2] : $oob();
      pos = pos + 2 | 0;
      const word = lo | hi << 8;
      const code = word >> 10 & 63;
      const interval = word & 1023;
      if (code === 0 && interval === 0) {
        break;
      }
      if (code === 59) {
        if ((pos + 4 | 0) > len) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "truncated SKIP record at byte ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, pos);
          return new _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidAnnotation(_string_builder.val));
        }
        const _tmp$3 = pos;
        const _tmp$4 = _tmp$3 >>> 0 < bytes.length ? bytes[_tmp$3] : $oob();
        const _tmp$5 = pos + 1 | 0;
        const hi16 = _tmp$4 | (_tmp$5 >>> 0 < bytes.length ? bytes[_tmp$5] : $oob()) << 8;
        const _tmp$6 = pos + 2 | 0;
        const _tmp$7 = _tmp$6 >>> 0 < bytes.length ? bytes[_tmp$6] : $oob();
        const _tmp$8 = pos + 3 | 0;
        const lo16 = _tmp$7 | (_tmp$8 >>> 0 < bytes.length ? bytes[_tmp$8] : $oob()) << 8;
        pos = pos + 4 | 0;
        const delta = hi16 << 16 | lo16;
        cur_sample = cur_sample + delta | 0;
      } else {
        if (code === 60) {
          const _p = interval & 255;
          const n = _p >= 128 ? _p - 256 | 0 : _p;
          cur_num = n;
          if (!(anns.len === 0)) {
            const _bind = anns.len - 1 | 0;
            if (_bind < 0 || _bind >= anns.len) {
              $panic();
            }
            const last = anns.buf[_bind];
            const _bind$2 = anns.len - 1 | 0;
            const _bind$3 = new _M0TP38ssyy661912moon__cardio4wfdb10Annotation(last.sample, last.code, last.symbol, last.subtyp, last.chan, n, last.aux);
            if (_bind$2 < 0 || _bind$2 >= anns.len) {
              $panic();
            }
            anns.buf[_bind$2] = _bind$3;
          }
        } else {
          if (code === 61) {
            const _p = interval & 255;
            const s = _p >= 128 ? _p - 256 | 0 : _p;
            if (!(anns.len === 0)) {
              const _bind = anns.len - 1 | 0;
              if (_bind < 0 || _bind >= anns.len) {
                $panic();
              }
              const last = anns.buf[_bind];
              const _bind$2 = anns.len - 1 | 0;
              const _bind$3 = new _M0TP38ssyy661912moon__cardio4wfdb10Annotation(last.sample, last.code, last.symbol, s, last.chan, last.num, last.aux);
              if (_bind$2 < 0 || _bind$2 >= anns.len) {
                $panic();
              }
              anns.buf[_bind$2] = _bind$3;
            }
          } else {
            if (code === 62) {
              const _p = interval & 255;
              const c = _p >= 128 ? _p - 256 | 0 : _p;
              cur_chan = c;
              if (!(anns.len === 0)) {
                const _bind = anns.len - 1 | 0;
                if (_bind < 0 || _bind >= anns.len) {
                  $panic();
                }
                const last = anns.buf[_bind];
                const _bind$2 = anns.len - 1 | 0;
                const _bind$3 = new _M0TP38ssyy661912moon__cardio4wfdb10Annotation(last.sample, last.code, last.symbol, last.subtyp, c, last.num, last.aux);
                if (_bind$2 < 0 || _bind$2 >= anns.len) {
                  $panic();
                }
                anns.buf[_bind$2] = _bind$3;
              }
            } else {
              if (code === 63) {
                const padded = interval + (interval & 1) | 0;
                if ((pos + padded | 0) > len) {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p = "truncated AUX string at byte ";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGiE(_string_builder, pos);
                  return new _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationERP38ssyy661912moon__cardio4wfdb9WfdbErrorE3Err(new _M0DTPC15error5Error62ssyy6619_2fmoon__cardio_2fwfdb_2eWfdbError_2eInvalidAnnotation(_string_builder.val));
                }
                const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                let _tmp$3 = 0;
                while (true) {
                  const i = _tmp$3;
                  if (i < interval) {
                    const _tmp$4 = pos + i | 0;
                    const ch = _tmp$4 >>> 0 < bytes.length ? bytes[_tmp$4] : $oob();
                    if (ch !== 0) {
                      _M0IPB13StringBuilderPB6Logger11write__char(sb, ch);
                    }
                    _tmp$3 = i + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                pos = pos + padded | 0;
                if (!(anns.len === 0)) {
                  const _bind = anns.len - 1 | 0;
                  if (_bind < 0 || _bind >= anns.len) {
                    $panic();
                  }
                  const last = anns.buf[_bind];
                  const _bind$2 = anns.len - 1 | 0;
                  const _bind$3 = new _M0TP38ssyy661912moon__cardio4wfdb10Annotation(last.sample, last.code, last.symbol, last.subtyp, last.chan, last.num, sb.val);
                  if (_bind$2 < 0 || _bind$2 >= anns.len) {
                    $panic();
                  }
                  anns.buf[_bind$2] = _bind$3;
                }
              } else {
                cur_sample = cur_sample + interval | 0;
                _M0MPC15array5Array4pushGRP38ssyy661912moon__cardio3dsp6BiquadE(anns, new _M0TP38ssyy661912moon__cardio4wfdb10Annotation(cur_sample, code, _M0FP38ssyy661912moon__cardio4wfdb18annotation__symbol(code), 0, cur_chan, cur_num, ""));
              }
            }
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP38ssyy661912moon__cardio4wfdb10AnnotationERP38ssyy661912moon__cardio4wfdb9WfdbErrorE2Ok(anns);
}
function _M0FP38ssyy661912moon__cardio4wfdb30extract__beat__samples_2einner(annotations, normal_only) {
  const beats = new _M0TPB5ArrayGiE([], 0);
  const _bind = annotations.len;
  const _bind$2 = annotations.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const ann = _bind$2[_];
      const keep = normal_only ? _M0FP38ssyy661912moon__cardio4wfdb22is__normal__beat__code(ann.code) : _M0FP38ssyy661912moon__cardio4wfdb14is__beat__code(ann.code);
      if (keep) {
        _M0MPC15array5Array4pushGiE(beats, ann.sample);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return beats;
}
function _M0IP28ssyy661912moon__cardio11CardioErrorPC15debug5Debug8to__repr(_x_116) {
  switch (_x_116.$tag) {
    case 4: {
      const _Wfdb = _x_116;
      const _$42$arg_117 = _Wfdb._0;
      return _M0MPC15debug4Repr4ctor("Wfdb", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IP38ssyy661912moon__cardio4wfdb9WfdbErrorPC15debug5Debug8to__repr(_$42$arg_117) }], 1));
    }
    case 3: {
      const _Dsp = _x_116;
      const _$42$arg_118 = _Dsp._0;
      return _M0MPC15debug4Repr4ctor("Dsp", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IP38ssyy661912moon__cardio3dsp8DspErrorPC15debug5Debug8to__repr(_$42$arg_118) }], 1));
    }
    case 2: {
      const _Hrv = _x_116;
      const _$42$arg_119 = _Hrv._0;
      return _M0MPC15debug4Repr4ctor("Hrv", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IP38ssyy661912moon__cardio3hrv8HrvErrorPC15debug5Debug8to__repr(_$42$arg_119) }], 1));
    }
    default: {
      const _InvalidChannel = _x_116;
      const _$42$arg_120 = _InvalidChannel._0;
      return _M0MPC15debug4Repr4ctor("InvalidChannel", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0IPC13int3IntPC15debug5Debug8to__repr(_$42$arg_120) }], 1));
    }
  }
}
function _M0FP28ssyy661912moon__cardio19analyze__rr_2einner(rr_ms, record_name, clean_artifacts) {
  const cleaned = clean_artifacts ? _M0FP38ssyy661912moon__cardio3dsp28clean__rr__intervals_2einner(rr_ms, 300, 2000, 0.2, true) : new _M0TP38ssyy661912moon__cardio3dsp9CleanedRr(_M0MPC15array5Array4copyGdE(rr_ms), new _M0TPB5ArrayGiE([], 0), 0);
  let td;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38ssyy661912moon__cardio3hrv21compute__time__domain(cleaned.nn_ms);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        td = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv(_try_err));
  }
  let stress;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP38ssyy661912moon__cardio3hrv30compute__stress__index_2einner(cleaned.nn_ms, 50);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        stress = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv(_try_err$2));
  }
  let fw;
  let _try_err$3;
  _L$3: {
    _L$4: {
      const _bind = _M0FP38ssyy661912moon__cardio3hrv41compute__frequency__domain__welch_2einner(cleaned.nn_ms, 4);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        fw = _ok._0;
      } else {
        const _err = _bind;
        _try_err$3 = _err._0;
        break _L$4;
      }
      break _L$3;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv(_try_err$3));
  }
  let fl;
  let _try_err$4;
  _L$4: {
    _L$5: {
      const _bind = _M0FP38ssyy661912moon__cardio3hrv40compute__frequency__domain__lomb_2einner(cleaned.nn_ms, 512);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        fl = _ok._0;
      } else {
        const _err = _bind;
        _try_err$4 = _err._0;
        break _L$5;
      }
      break _L$4;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv(_try_err$4));
  }
  let far;
  let _try_err$5;
  _L$5: {
    _L$6: {
      const _bind = _M0FP38ssyy661912moon__cardio3hrv38compute__frequency__domain__ar_2einner(cleaned.nn_ms, 4, 16, 4096);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        far = _ok._0;
      } else {
        const _err = _bind;
        _try_err$5 = _err._0;
        break _L$6;
      }
      break _L$5;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv(_try_err$5));
  }
  let nl;
  let _try_err$6;
  _L$6: {
    _L$7: {
      const _bind = _M0FP38ssyy661912moon__cardio3hrv18compute__nonlinear(cleaned.nn_ms);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        nl = _ok._0;
      } else {
        const _err = _bind;
        _try_err$6 = _err._0;
        break _L$7;
      }
      break _L$6;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eHrv(_try_err$6));
  }
  let total_ms = 0;
  const _bind = rr_ms.len;
  const _bind$2 = rr_ms.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      total_ms = total_ms + x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE2Ok(new _M0TP28ssyy661912moon__cardio12CardioReport(record_name, 0, total_ms / 1000, new _M0TPB5ArrayGiE([], 0), _M0MPC15array5Array4copyGdE(rr_ms), cleaned, td, stress, fw, fl, far, nl, undefined, undefined, undefined));
}
function _M0FP28ssyy661912moon__cardio20analyze__ecg_2einner(samples, sampling_freq, record_name, powerline_hz) {
  let cleaned_sig;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp18clean__ecg_2einner(samples, sampling_freq, 0.5, 40, powerline_hz);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        cleaned_sig = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eDsp(_try_err));
  }
  let sqi;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp16assess__ecg__sqi(cleaned_sig, sampling_freq);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        sqi = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    sqi = undefined;
  }
  let peaks;
  let _try_err$3;
  _L$3: {
    _L$4: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp31detect__r__peaks__pan__tompkins(cleaned_sig, sampling_freq);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        peaks = _ok._0;
      } else {
        const _err = _bind;
        _try_err$3 = _err._0;
        break _L$4;
      }
      break _L$3;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eDsp(_try_err$3));
  }
  let edr;
  let _try_err$4;
  _L$4: {
    _L$5: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp35estimate__respiration__rate_2einner(cleaned_sig, peaks, sampling_freq, false, 0.1, 0.5);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        edr = _ok._0;
      } else {
        const _err = _bind;
        _try_err$4 = _err._0;
        break _L$5;
      }
      break _L$4;
    }
    edr = undefined;
  }
  let morphology;
  let _try_err$5;
  _L$5: {
    _L$6: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp14delineate__ecg(cleaned_sig, peaks, sampling_freq);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        morphology = _ok._0;
      } else {
        const _err = _bind;
        _try_err$5 = _err._0;
        break _L$6;
      }
      break _L$5;
    }
    morphology = undefined;
  }
  let raw_rr;
  let _try_err$6;
  _L$6: {
    _L$7: {
      const _bind = _M0FP38ssyy661912moon__cardio3dsp20r__peaks__to__rr__ms(peaks, sampling_freq);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        raw_rr = _ok._0;
      } else {
        const _err = _bind;
        _try_err$6 = _err._0;
        break _L$7;
      }
      break _L$6;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error43ssyy6619_2fmoon__cardio_2eCardioError_2eDsp(_try_err$6));
  }
  const _bind = _M0FP28ssyy661912moon__cardio19analyze__rr_2einner(raw_rr, record_name, true);
  let base;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    base = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE2Ok(new _M0TP28ssyy661912moon__cardio12CardioReport(base.record_name, sampling_freq, (samples.len + 0) / sampling_freq, peaks, base.raw_rr_ms, base.cleaned_rr, base.time_domain, base.stress, base.freq_welch, base.freq_lomb, base.freq_ar, base.nonlinear, sqi, edr, morphology));
}
function _M0FP28ssyy661912moon__cardio21analyze__wfdb_2einner(hea_text, dat_bytes, channel, verify_checksum, powerline_hz) {
  let header;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38ssyy661912moon__cardio4wfdb13parse__header(hea_text);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        header = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error44ssyy6619_2fmoon__cardio_2eCardioError_2eWfdb(_try_err));
  }
  let sig_data;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP38ssyy661912moon__cardio4wfdb23decode__signals_2einner(header, dat_bytes, verify_checksum);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        sig_data = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error44ssyy6619_2fmoon__cardio_2eCardioError_2eWfdb(_try_err$2));
  }
  if (channel < 0 || channel >= sig_data.physical.len) {
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error54ssyy6619_2fmoon__cardio_2eCardioError_2eInvalidChannel(channel));
  }
  const _bind = sig_data.physical;
  if (channel < 0 || channel >= _bind.len) {
    $panic();
  }
  return _M0FP28ssyy661912moon__cardio20analyze__ecg_2einner(_bind.buf[channel], header.sampling_freq, header.record_name, powerline_hz);
}
function _M0FP28ssyy661912moon__cardio27analyze__wfdb__lead_2einner(hea_text, dat_bytes, lead_name, verify_checksum, powerline_hz) {
  let header;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38ssyy661912moon__cardio4wfdb13parse__header(hea_text);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        header = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error44ssyy6619_2fmoon__cardio_2eCardioError_2eWfdb(_try_err));
  }
  const _bind = _M0MP38ssyy661912moon__cardio4wfdb12RecordHeader13find__channel(header, lead_name);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP28ssyy661912moon__cardio12CardioReportRP28ssyy661912moon__cardio11CardioErrorE3Err(new _M0DTPC15error5Error54ssyy6619_2fmoon__cardio_2eCardioError_2eInvalidChannel(-1));
  } else {
    const _Some = _bind;
    const _ch = _Some;
    return _M0FP28ssyy661912moon__cardio21analyze__wfdb_2einner(hea_text, dat_bytes, _ch, verify_checksum, powerline_hz);
  }
}
function _M0FP28ssyy661912moon__cardio6round2(v) {
  const scaled = _M0MPC16double6Double7to__int(_M0FPC16double5round(v * 100));
  const neg = scaled < 0;
  const a = neg ? -scaled | 0 : scaled;
  const whole = a / 100 | 0;
  const frac = a % 100 | 0;
  const sign = neg ? "-" : "";
  let f;
  if (frac < 10) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "0";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    f = _string_builder.val;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    f = _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, sign);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
  const _p = ".";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, f);
  return _string_builder.val;
}
function _M0FP28ssyy661912moon__cardio6round3(v) {
  const scaled = _M0MPC16double6Double7to__int(_M0FPC16double5round(v * 1000));
  const neg = scaled < 0;
  const a = neg ? -scaled | 0 : scaled;
  const whole = a / 1000 | 0;
  const frac = a % 1000 | 0;
  const sign = neg ? "-" : "";
  let f;
  if (frac < 10) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "00";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    f = _string_builder.val;
  } else {
    if (frac < 100) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "0";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
      f = _string_builder.val;
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
      f = _string_builder.val;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, sign);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
  const _p = ".";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, f);
  return _string_builder.val;
}
function _M0FP28ssyy661912moon__cardio17sqi__grade__label(grade) {
  switch (grade) {
    case 0: {
      return "Good";
    }
    case 1: {
      return "Acceptable";
    }
    default: {
      return "Poor";
    }
  }
}
function _M0MP28ssyy661912moon__cardio12CardioReport12to__markdown(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const td = self.time_domain;
  const st = self.stress;
  const fw = self.freq_welch;
  const fl = self.freq_lomb;
  const far = self.freq_ar;
  const nl = self.nonlinear;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# Clinical ECG & HRV Report: `";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, self.record_name);
  const _p$2 = "`\n\n";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _p$3 = _string_builder.val;
  sb.val = `${sb.val}${_p$3}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "- **Duration**: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP28ssyy661912moon__cardio6round2(self.duration_sec));
  const _p$5 = " s | **Fs**: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP28ssyy661912moon__cardio6round2(self.sampling_freq));
  const _p$6 = " Hz | **Beats (NN)**: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, td.count);
  const _p$7 = " | **Artifacts Rejected**: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, self.cleaned_rr.rejected_indices.len);
  const _p$8 = " (";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP28ssyy661912moon__cardio6round2(self.cleaned_rr.artifact_ratio * 100));
  const _p$9 = "%)\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  const _p$10 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$10}`;
  const _bind = self.sqi;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _s = _Some;
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$11 = "- **Signal Quality (SQI)**: **";
    _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio17sqi__grade__label(_s.grade));
    const _p$12 = "** (kSQI=";
    _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(_s.kurtosis));
    const _p$13 = ", pSQI=";
    _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(_s.qrs_power_ratio));
    const _p$14 = ", basSQI=";
    _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(_s.baseline_power_ratio));
    const _p$15 = ")\n";
    _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
    const _p$16 = _string_builder$3.val;
    sb.val = `${sb.val}${_p$16}`;
  }
  const _bind$2 = self.edr;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _e = _Some;
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$11 = "- **Respiration Rate (";
    _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _e.method_name);
    const _p$12 = ")**: **";
    _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(_e.resp_rate_bpm));
    const _p$13 = " breaths/min** (";
    _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round3(_e.resp_freq_hz));
    const _p$14 = " Hz, purity=";
    _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(_e.spectral_purity));
    const _p$15 = ")\n";
    _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
    const _p$16 = _string_builder$3.val;
    sb.val = `${sb.val}${_p$16}`;
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 10);
  const _bind$3 = self.morphology;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _m = _Some;
    if (_m.beat_count > 0) {
      const _p$11 = "## ECG Morphology & Clinical Intervals\n\n";
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = "| Interval / Feature | Median Value | Unit |\n| :--- | ---: | :--- |\n";
      sb.val = `${sb.val}${_p$12}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = "| PR Interval | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(_m.median_pr_ms));
      const _p$14 = " | ms |\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      const _p$15 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$15}`;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$16 = "| QRS Duration | ";
      _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP28ssyy661912moon__cardio6round2(_m.median_qrs_ms));
      const _p$17 = " | ms |\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
      const _p$18 = _string_builder$4.val;
      sb.val = `${sb.val}${_p$18}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "| QT Interval | ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP28ssyy661912moon__cardio6round2(_m.median_qt_ms));
      const _p$20 = " | ms |\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      const _p$21 = _string_builder$5.val;
      sb.val = `${sb.val}${_p$21}`;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$22 = "| QTc (Bazett) | ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_m.qtc_bazett_ms));
      const _p$23 = " | ms |\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$23}`;
      const _p$24 = _string_builder$6.val;
      sb.val = `${sb.val}${_p$24}`;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$25 = "| QTc (Fridericia) | ";
      _string_builder$7.val = `${_string_builder$7.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP28ssyy661912moon__cardio6round2(_m.qtc_fridericia_ms));
      const _p$26 = " | ms |\n";
      _string_builder$7.val = `${_string_builder$7.val}${_p$26}`;
      const _p$27 = _string_builder$7.val;
      sb.val = `${sb.val}${_p$27}`;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$28 = "| R-Wave Amplitude | ";
      _string_builder$8.val = `${_string_builder$8.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP28ssyy661912moon__cardio6round2(_m.median_r_amplitude_mv));
      const _p$29 = " | mV |\n\n";
      _string_builder$8.val = `${_string_builder$8.val}${_p$29}`;
      const _p$30 = _string_builder$8.val;
      sb.val = `${sb.val}${_p$30}`;
    }
  }
  const _p$11 = "## Time-Domain, Geometric & Stress Metrics\n\n";
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = "| Metric | Value | Unit |\n| :--- | ---: | :--- |\n";
  sb.val = `${sb.val}${_p$12}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$13 = "| Mean HR | ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(td.mean_hr_bpm));
  const _p$14 = " | bpm |\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
  const _p$15 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$15}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$16 = "| Min / Max HR | ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP28ssyy661912moon__cardio6round2(td.min_hr_bpm));
  const _p$17 = " / ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP28ssyy661912moon__cardio6round2(td.max_hr_bpm));
  const _p$18 = " | bpm |\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  const _p$19 = _string_builder$4.val;
  sb.val = `${sb.val}${_p$19}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$20 = "| Mean NN | ";
  _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP28ssyy661912moon__cardio6round2(td.mean_nn_ms));
  const _p$21 = " | ms |\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
  const _p$22 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$22}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$23 = "| SDNN | ";
  _string_builder$6.val = `${_string_builder$6.val}${_p$23}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(td.sdnn_ms));
  const _p$24 = " | ms |\n";
  _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
  const _p$25 = _string_builder$6.val;
  sb.val = `${sb.val}${_p$25}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$26 = "| RMSSD | ";
  _string_builder$7.val = `${_string_builder$7.val}${_p$26}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP28ssyy661912moon__cardio6round2(td.rmssd_ms));
  const _p$27 = " | ms |\n";
  _string_builder$7.val = `${_string_builder$7.val}${_p$27}`;
  const _p$28 = _string_builder$7.val;
  sb.val = `${sb.val}${_p$28}`;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$29 = "| SDSD | ";
  _string_builder$8.val = `${_string_builder$8.val}${_p$29}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP28ssyy661912moon__cardio6round2(td.sdsd_ms));
  const _p$30 = " | ms |\n";
  _string_builder$8.val = `${_string_builder$8.val}${_p$30}`;
  const _p$31 = _string_builder$8.val;
  sb.val = `${sb.val}${_p$31}`;
  const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$32 = "| pNN50 (NN50) | ";
  _string_builder$9.val = `${_string_builder$9.val}${_p$32}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP28ssyy661912moon__cardio6round2(td.pnn50));
  const _p$33 = " (";
  _string_builder$9.val = `${_string_builder$9.val}${_p$33}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, td.nn50);
  const _p$34 = ") | % |\n";
  _string_builder$9.val = `${_string_builder$9.val}${_p$34}`;
  const _p$35 = _string_builder$9.val;
  sb.val = `${sb.val}${_p$35}`;
  const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$36 = "| pNN20 (NN20) | ";
  _string_builder$10.val = `${_string_builder$10.val}${_p$36}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP28ssyy661912moon__cardio6round2(td.pnn20));
  const _p$37 = " (";
  _string_builder$10.val = `${_string_builder$10.val}${_p$37}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, td.nn20);
  const _p$38 = ") | % |\n";
  _string_builder$10.val = `${_string_builder$10.val}${_p$38}`;
  const _p$39 = _string_builder$10.val;
  sb.val = `${sb.val}${_p$39}`;
  const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$40 = "| HRV Triangular Index (HTI) | ";
  _string_builder$11.val = `${_string_builder$11.val}${_p$40}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, _M0FP28ssyy661912moon__cardio6round2(td.hti));
  const _p$41 = " | - |\n";
  _string_builder$11.val = `${_string_builder$11.val}${_p$41}`;
  const _p$42 = _string_builder$11.val;
  sb.val = `${sb.val}${_p$42}`;
  const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$43 = "| TINN | ";
  _string_builder$12.val = `${_string_builder$12.val}${_p$43}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP28ssyy661912moon__cardio6round2(td.tinn_ms));
  const _p$44 = " | ms |\n";
  _string_builder$12.val = `${_string_builder$12.val}${_p$44}`;
  const _p$45 = _string_builder$12.val;
  sb.val = `${sb.val}${_p$45}`;
  const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$46 = "| Baevsky Stress Index (SI / √SI) | ";
  _string_builder$13.val = `${_string_builder$13.val}${_p$46}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP28ssyy661912moon__cardio6round2(st.stress_index));
  const _p$47 = " / ";
  _string_builder$13.val = `${_string_builder$13.val}${_p$47}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP28ssyy661912moon__cardio6round2(st.stress_index_sqrt));
  const _p$48 = " | s⁻² |\n\n";
  _string_builder$13.val = `${_string_builder$13.val}${_p$48}`;
  const _p$49 = _string_builder$13.val;
  sb.val = `${sb.val}${_p$49}`;
  const _p$50 = "## Frequency-Domain Metrics\n\n";
  sb.val = `${sb.val}${_p$50}`;
  const _string_builder$14 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$51 = "| Band / Index | Welch PSD | Lomb-Scargle | ";
  _string_builder$14.val = `${_string_builder$14.val}${_p$51}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$14, far.method_name);
  const _p$52 = " | Unit |\n| :--- | ---: | ---: | ---: | :--- |\n";
  _string_builder$14.val = `${_string_builder$14.val}${_p$52}`;
  const _p$53 = _string_builder$14.val;
  sb.val = `${sb.val}${_p$53}`;
  const _string_builder$15 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$54 = "| VLF (0.0033–0.04 Hz) | ";
  _string_builder$15.val = `${_string_builder$15.val}${_p$54}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, _M0FP28ssyy661912moon__cardio6round2(fw.vlf_ms2));
  const _p$55 = " | ";
  _string_builder$15.val = `${_string_builder$15.val}${_p$55}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, _M0FP28ssyy661912moon__cardio6round2(fl.vlf_ms2));
  const _p$56 = " | ";
  _string_builder$15.val = `${_string_builder$15.val}${_p$56}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, _M0FP28ssyy661912moon__cardio6round2(far.vlf_ms2));
  const _p$57 = " | ms² |\n";
  _string_builder$15.val = `${_string_builder$15.val}${_p$57}`;
  const _p$58 = _string_builder$15.val;
  sb.val = `${sb.val}${_p$58}`;
  const _string_builder$16 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$59 = "| LF (0.04–0.15 Hz) | ";
  _string_builder$16.val = `${_string_builder$16.val}${_p$59}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP28ssyy661912moon__cardio6round2(fw.lf_ms2));
  const _p$60 = " | ";
  _string_builder$16.val = `${_string_builder$16.val}${_p$60}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP28ssyy661912moon__cardio6round2(fl.lf_ms2));
  const _p$61 = " | ";
  _string_builder$16.val = `${_string_builder$16.val}${_p$61}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP28ssyy661912moon__cardio6round2(far.lf_ms2));
  const _p$62 = " | ms² |\n";
  _string_builder$16.val = `${_string_builder$16.val}${_p$62}`;
  const _p$63 = _string_builder$16.val;
  sb.val = `${sb.val}${_p$63}`;
  const _string_builder$17 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$64 = "| HF (0.15–0.40 Hz) | ";
  _string_builder$17.val = `${_string_builder$17.val}${_p$64}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP28ssyy661912moon__cardio6round2(fw.hf_ms2));
  const _p$65 = " | ";
  _string_builder$17.val = `${_string_builder$17.val}${_p$65}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP28ssyy661912moon__cardio6round2(fl.hf_ms2));
  const _p$66 = " | ";
  _string_builder$17.val = `${_string_builder$17.val}${_p$66}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP28ssyy661912moon__cardio6round2(far.hf_ms2));
  const _p$67 = " | ms² |\n";
  _string_builder$17.val = `${_string_builder$17.val}${_p$67}`;
  const _p$68 = _string_builder$17.val;
  sb.val = `${sb.val}${_p$68}`;
  const _string_builder$18 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$69 = "| Total Power | ";
  _string_builder$18.val = `${_string_builder$18.val}${_p$69}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP28ssyy661912moon__cardio6round2(fw.total_power_ms2));
  const _p$70 = " | ";
  _string_builder$18.val = `${_string_builder$18.val}${_p$70}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP28ssyy661912moon__cardio6round2(fl.total_power_ms2));
  const _p$71 = " | ";
  _string_builder$18.val = `${_string_builder$18.val}${_p$71}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP28ssyy661912moon__cardio6round2(far.total_power_ms2));
  const _p$72 = " | ms² |\n";
  _string_builder$18.val = `${_string_builder$18.val}${_p$72}`;
  const _p$73 = _string_builder$18.val;
  sb.val = `${sb.val}${_p$73}`;
  const _string_builder$19 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$74 = "| LF / HF Ratio | ";
  _string_builder$19.val = `${_string_builder$19.val}${_p$74}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$19, _M0FP28ssyy661912moon__cardio6round3(fw.lf_hf_ratio));
  const _p$75 = " | ";
  _string_builder$19.val = `${_string_builder$19.val}${_p$75}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$19, _M0FP28ssyy661912moon__cardio6round3(fl.lf_hf_ratio));
  const _p$76 = " | ";
  _string_builder$19.val = `${_string_builder$19.val}${_p$76}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$19, _M0FP28ssyy661912moon__cardio6round3(far.lf_hf_ratio));
  const _p$77 = " | - |\n";
  _string_builder$19.val = `${_string_builder$19.val}${_p$77}`;
  const _p$78 = _string_builder$19.val;
  sb.val = `${sb.val}${_p$78}`;
  const _string_builder$20 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$79 = "| LFn / HFn | ";
  _string_builder$20.val = `${_string_builder$20.val}${_p$79}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP28ssyy661912moon__cardio6round2(fw.lf_norm));
  const _p$80 = " / ";
  _string_builder$20.val = `${_string_builder$20.val}${_p$80}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP28ssyy661912moon__cardio6round2(fw.hf_norm));
  const _p$81 = " | ";
  _string_builder$20.val = `${_string_builder$20.val}${_p$81}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP28ssyy661912moon__cardio6round2(fl.lf_norm));
  const _p$82 = " / ";
  _string_builder$20.val = `${_string_builder$20.val}${_p$82}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP28ssyy661912moon__cardio6round2(fl.hf_norm));
  const _p$83 = " | ";
  _string_builder$20.val = `${_string_builder$20.val}${_p$83}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP28ssyy661912moon__cardio6round2(far.lf_norm));
  const _p$84 = " / ";
  _string_builder$20.val = `${_string_builder$20.val}${_p$84}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP28ssyy661912moon__cardio6round2(far.hf_norm));
  const _p$85 = " | n.u. |\n";
  _string_builder$20.val = `${_string_builder$20.val}${_p$85}`;
  const _p$86 = _string_builder$20.val;
  sb.val = `${sb.val}${_p$86}`;
  const _string_builder$21 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$87 = "| LF / HF Peak Freq | ";
  _string_builder$21.val = `${_string_builder$21.val}${_p$87}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP28ssyy661912moon__cardio6round3(fw.lf_peak_hz));
  const _p$88 = " / ";
  _string_builder$21.val = `${_string_builder$21.val}${_p$88}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP28ssyy661912moon__cardio6round3(fw.hf_peak_hz));
  const _p$89 = " | ";
  _string_builder$21.val = `${_string_builder$21.val}${_p$89}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP28ssyy661912moon__cardio6round3(fl.lf_peak_hz));
  const _p$90 = " / ";
  _string_builder$21.val = `${_string_builder$21.val}${_p$90}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP28ssyy661912moon__cardio6round3(fl.hf_peak_hz));
  const _p$91 = " | ";
  _string_builder$21.val = `${_string_builder$21.val}${_p$91}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP28ssyy661912moon__cardio6round3(far.lf_peak_hz));
  const _p$92 = " / ";
  _string_builder$21.val = `${_string_builder$21.val}${_p$92}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP28ssyy661912moon__cardio6round3(far.hf_peak_hz));
  const _p$93 = " | Hz |\n\n";
  _string_builder$21.val = `${_string_builder$21.val}${_p$93}`;
  const _p$94 = _string_builder$21.val;
  sb.val = `${sb.val}${_p$94}`;
  const _p$95 = "## Nonlinear Metrics\n\n";
  sb.val = `${sb.val}${_p$95}`;
  const _p$96 = "| Metric | Value | Unit |\n| :--- | ---: | :--- |\n";
  sb.val = `${sb.val}${_p$96}`;
  const _string_builder$22 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$97 = "| Poincaré SD1 | ";
  _string_builder$22.val = `${_string_builder$22.val}${_p$97}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$22, _M0FP28ssyy661912moon__cardio6round2(nl.sd1_ms));
  const _p$98 = " | ms |\n";
  _string_builder$22.val = `${_string_builder$22.val}${_p$98}`;
  const _p$99 = _string_builder$22.val;
  sb.val = `${sb.val}${_p$99}`;
  const _string_builder$23 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$100 = "| Poincaré SD2 | ";
  _string_builder$23.val = `${_string_builder$23.val}${_p$100}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$23, _M0FP28ssyy661912moon__cardio6round2(nl.sd2_ms));
  const _p$101 = " | ms |\n";
  _string_builder$23.val = `${_string_builder$23.val}${_p$101}`;
  const _p$102 = _string_builder$23.val;
  sb.val = `${sb.val}${_p$102}`;
  const _string_builder$24 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$103 = "| SD1 / SD2 Ratio | ";
  _string_builder$24.val = `${_string_builder$24.val}${_p$103}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$24, _M0FP28ssyy661912moon__cardio6round3(nl.sd1_sd2_ratio));
  const _p$104 = " | - |\n";
  _string_builder$24.val = `${_string_builder$24.val}${_p$104}`;
  const _p$105 = _string_builder$24.val;
  sb.val = `${sb.val}${_p$105}`;
  const _string_builder$25 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$106 = "| Ellipse Area S | ";
  _string_builder$25.val = `${_string_builder$25.val}${_p$106}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$25, _M0FP28ssyy661912moon__cardio6round2(nl.ellipse_area_ms2));
  const _p$107 = " | ms² |\n";
  _string_builder$25.val = `${_string_builder$25.val}${_p$107}`;
  const _p$108 = _string_builder$25.val;
  sb.val = `${sb.val}${_p$108}`;
  const _string_builder$26 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$109 = "| CSI / CVI | ";
  _string_builder$26.val = `${_string_builder$26.val}${_p$109}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$26, _M0FP28ssyy661912moon__cardio6round3(nl.csi));
  const _p$110 = " / ";
  _string_builder$26.val = `${_string_builder$26.val}${_p$110}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$26, _M0FP28ssyy661912moon__cardio6round3(nl.cvi));
  const _p$111 = " | - |\n";
  _string_builder$26.val = `${_string_builder$26.val}${_p$111}`;
  const _p$112 = _string_builder$26.val;
  sb.val = `${sb.val}${_p$112}`;
  const _string_builder$27 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$113 = "| Sample Entropy (SampEn) | ";
  _string_builder$27.val = `${_string_builder$27.val}${_p$113}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$27, _M0FP28ssyy661912moon__cardio6round3(nl.sample_entropy));
  const _p$114 = " | - |\n";
  _string_builder$27.val = `${_string_builder$27.val}${_p$114}`;
  const _p$115 = _string_builder$27.val;
  sb.val = `${sb.val}${_p$115}`;
  const _string_builder$28 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$116 = "| Approximate Entropy (ApEn) | ";
  _string_builder$28.val = `${_string_builder$28.val}${_p$116}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$28, _M0FP28ssyy661912moon__cardio6round3(nl.approx_entropy));
  const _p$117 = " | - |\n";
  _string_builder$28.val = `${_string_builder$28.val}${_p$117}`;
  const _p$118 = _string_builder$28.val;
  sb.val = `${sb.val}${_p$118}`;
  const _string_builder$29 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$119 = "| DFA α1 (4–16 beats) | ";
  _string_builder$29.val = `${_string_builder$29.val}${_p$119}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$29, _M0FP28ssyy661912moon__cardio6round3(nl.dfa_alpha1));
  const _p$120 = " | - |\n";
  _string_builder$29.val = `${_string_builder$29.val}${_p$120}`;
  const _p$121 = _string_builder$29.val;
  sb.val = `${sb.val}${_p$121}`;
  const _string_builder$30 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$122 = "| DFA α2 (16–64 beats) | ";
  _string_builder$30.val = `${_string_builder$30.val}${_p$122}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$30, _M0FP28ssyy661912moon__cardio6round3(nl.dfa_alpha2));
  const _p$123 = " | - |\n";
  _string_builder$30.val = `${_string_builder$30.val}${_p$123}`;
  const _p$124 = _string_builder$30.val;
  sb.val = `${sb.val}${_p$124}`;
  return sb.val;
}
function _M0MP28ssyy661912moon__cardio12CardioReport16to__json__string(self) {
  const td = self.time_domain;
  const st = self.stress;
  const fw = self.freq_welch;
  const fl = self.freq_lomb;
  const far = self.freq_ar;
  const nl = self.nonlinear;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\n";
  sb.val = `${sb.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "  \"record_name\": \"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, self.record_name);
  const _p$3 = "\",\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  sb.val = `${sb.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "  \"sampling_freq\": ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP28ssyy661912moon__cardio6round2(self.sampling_freq));
  const _p$6 = ",\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _p$7 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$7}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "  \"duration_sec\": ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP28ssyy661912moon__cardio6round2(self.duration_sec));
  const _p$9 = ",\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  const _p$10 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$10}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$11 = "  \"nn_count\": ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, td.count);
  const _p$12 = ",\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
  const _p$13 = _string_builder$4.val;
  sb.val = `${sb.val}${_p$13}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "  \"artifact_ratio\": ";
  _string_builder$5.val = `${_string_builder$5.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP28ssyy661912moon__cardio6round3(self.cleaned_rr.artifact_ratio));
  const _p$15 = ",\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
  const _p$16 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$16}`;
  const _bind = self.sqi;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _s = _Some;
    const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$17 = "  \"sqi\": { \"grade\": \"";
    _string_builder$6.val = `${_string_builder$6.val}${_p$17}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio17sqi__grade__label(_s.grade));
    const _p$18 = "\", \"kurtosis\": ";
    _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_s.kurtosis));
    const _p$19 = ", \"qrs_power_ratio\": ";
    _string_builder$6.val = `${_string_builder$6.val}${_p$19}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round3(_s.qrs_power_ratio));
    const _p$20 = ", \"baseline_power_ratio\": ";
    _string_builder$6.val = `${_string_builder$6.val}${_p$20}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round3(_s.baseline_power_ratio));
    const _p$21 = " },\n";
    _string_builder$6.val = `${_string_builder$6.val}${_p$21}`;
    const _p$22 = _string_builder$6.val;
    sb.val = `${sb.val}${_p$22}`;
  }
  const _bind$2 = self.edr;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _e = _Some;
    const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$17 = "  \"edr\": { \"resp_rate_bpm\": ";
    _string_builder$6.val = `${_string_builder$6.val}${_p$17}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_e.resp_rate_bpm));
    const _p$18 = ", \"resp_freq_hz\": ";
    _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round3(_e.resp_freq_hz));
    const _p$19 = ", \"spectral_purity\": ";
    _string_builder$6.val = `${_string_builder$6.val}${_p$19}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round3(_e.spectral_purity));
    const _p$20 = " },\n";
    _string_builder$6.val = `${_string_builder$6.val}${_p$20}`;
    const _p$21 = _string_builder$6.val;
    sb.val = `${sb.val}${_p$21}`;
  }
  const _bind$3 = self.morphology;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _m = _Some;
    if (_m.beat_count > 0) {
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$17 = "  \"morphology\": { \"pr_ms\": ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_m.median_pr_ms));
      const _p$18 = ", \"qrs_ms\": ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_m.median_qrs_ms));
      const _p$19 = ", \"qt_ms\": ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_m.median_qt_ms));
      const _p$20 = ", \"qtc_bazett_ms\": ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_m.qtc_bazett_ms));
      const _p$21 = ", \"qtc_fridericia_ms\": ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(_m.qtc_fridericia_ms));
      const _p$22 = " },\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$22}`;
      const _p$23 = _string_builder$6.val;
      sb.val = `${sb.val}${_p$23}`;
    }
  }
  const _p$17 = "  \"time_domain\": {\n";
  sb.val = `${sb.val}${_p$17}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$18 = "    \"mean_hr_bpm\": ";
  _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP28ssyy661912moon__cardio6round2(td.mean_hr_bpm));
  const _p$19 = ",\n";
  _string_builder$6.val = `${_string_builder$6.val}${_p$19}`;
  const _p$20 = _string_builder$6.val;
  sb.val = `${sb.val}${_p$20}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$21 = "    \"mean_nn_ms\": ";
  _string_builder$7.val = `${_string_builder$7.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP28ssyy661912moon__cardio6round2(td.mean_nn_ms));
  const _p$22 = ",\n";
  _string_builder$7.val = `${_string_builder$7.val}${_p$22}`;
  const _p$23 = _string_builder$7.val;
  sb.val = `${sb.val}${_p$23}`;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$24 = "    \"sdnn_ms\": ";
  _string_builder$8.val = `${_string_builder$8.val}${_p$24}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP28ssyy661912moon__cardio6round2(td.sdnn_ms));
  const _p$25 = ",\n";
  _string_builder$8.val = `${_string_builder$8.val}${_p$25}`;
  const _p$26 = _string_builder$8.val;
  sb.val = `${sb.val}${_p$26}`;
  const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$27 = "    \"rmssd_ms\": ";
  _string_builder$9.val = `${_string_builder$9.val}${_p$27}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP28ssyy661912moon__cardio6round2(td.rmssd_ms));
  const _p$28 = ",\n";
  _string_builder$9.val = `${_string_builder$9.val}${_p$28}`;
  const _p$29 = _string_builder$9.val;
  sb.val = `${sb.val}${_p$29}`;
  const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$30 = "    \"sdsd_ms\": ";
  _string_builder$10.val = `${_string_builder$10.val}${_p$30}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP28ssyy661912moon__cardio6round2(td.sdsd_ms));
  const _p$31 = ",\n";
  _string_builder$10.val = `${_string_builder$10.val}${_p$31}`;
  const _p$32 = _string_builder$10.val;
  sb.val = `${sb.val}${_p$32}`;
  const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$33 = "    \"pnn50\": ";
  _string_builder$11.val = `${_string_builder$11.val}${_p$33}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, _M0FP28ssyy661912moon__cardio6round2(td.pnn50));
  const _p$34 = ",\n";
  _string_builder$11.val = `${_string_builder$11.val}${_p$34}`;
  const _p$35 = _string_builder$11.val;
  sb.val = `${sb.val}${_p$35}`;
  const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$36 = "    \"hti\": ";
  _string_builder$12.val = `${_string_builder$12.val}${_p$36}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _M0FP28ssyy661912moon__cardio6round2(td.hti));
  const _p$37 = ",\n";
  _string_builder$12.val = `${_string_builder$12.val}${_p$37}`;
  const _p$38 = _string_builder$12.val;
  sb.val = `${sb.val}${_p$38}`;
  const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$39 = "    \"tinn_ms\": ";
  _string_builder$13.val = `${_string_builder$13.val}${_p$39}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP28ssyy661912moon__cardio6round2(td.tinn_ms));
  const _p$40 = ",\n";
  _string_builder$13.val = `${_string_builder$13.val}${_p$40}`;
  const _p$41 = _string_builder$13.val;
  sb.val = `${sb.val}${_p$41}`;
  const _string_builder$14 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$42 = "    \"baevsky_si\": ";
  _string_builder$14.val = `${_string_builder$14.val}${_p$42}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$14, _M0FP28ssyy661912moon__cardio6round2(st.stress_index));
  const _p$43 = ",\n";
  _string_builder$14.val = `${_string_builder$14.val}${_p$43}`;
  const _p$44 = _string_builder$14.val;
  sb.val = `${sb.val}${_p$44}`;
  const _string_builder$15 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$45 = "    \"baevsky_si_sqrt\": ";
  _string_builder$15.val = `${_string_builder$15.val}${_p$45}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, _M0FP28ssyy661912moon__cardio6round2(st.stress_index_sqrt));
  const _p$46 = "\n";
  _string_builder$15.val = `${_string_builder$15.val}${_p$46}`;
  const _p$47 = _string_builder$15.val;
  sb.val = `${sb.val}${_p$47}`;
  const _p$48 = "  },\n";
  sb.val = `${sb.val}${_p$48}`;
  const _p$49 = "  \"frequency_domain\": {\n";
  sb.val = `${sb.val}${_p$49}`;
  const _string_builder$16 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$50 = "    \"welch\": { \"vlf_ms2\": ";
  _string_builder$16.val = `${_string_builder$16.val}${_p$50}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP28ssyy661912moon__cardio6round2(fw.vlf_ms2));
  const _p$51 = ", \"lf_ms2\": ";
  _string_builder$16.val = `${_string_builder$16.val}${_p$51}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP28ssyy661912moon__cardio6round2(fw.lf_ms2));
  const _p$52 = ", \"hf_ms2\": ";
  _string_builder$16.val = `${_string_builder$16.val}${_p$52}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP28ssyy661912moon__cardio6round2(fw.hf_ms2));
  const _p$53 = ", \"lf_hf_ratio\": ";
  _string_builder$16.val = `${_string_builder$16.val}${_p$53}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP28ssyy661912moon__cardio6round3(fw.lf_hf_ratio));
  const _p$54 = " },\n";
  _string_builder$16.val = `${_string_builder$16.val}${_p$54}`;
  const _p$55 = _string_builder$16.val;
  sb.val = `${sb.val}${_p$55}`;
  const _string_builder$17 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$56 = "    \"lomb_scargle\": { \"vlf_ms2\": ";
  _string_builder$17.val = `${_string_builder$17.val}${_p$56}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP28ssyy661912moon__cardio6round2(fl.vlf_ms2));
  const _p$57 = ", \"lf_ms2\": ";
  _string_builder$17.val = `${_string_builder$17.val}${_p$57}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP28ssyy661912moon__cardio6round2(fl.lf_ms2));
  const _p$58 = ", \"hf_ms2\": ";
  _string_builder$17.val = `${_string_builder$17.val}${_p$58}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP28ssyy661912moon__cardio6round2(fl.hf_ms2));
  const _p$59 = ", \"lf_hf_ratio\": ";
  _string_builder$17.val = `${_string_builder$17.val}${_p$59}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP28ssyy661912moon__cardio6round3(fl.lf_hf_ratio));
  const _p$60 = " },\n";
  _string_builder$17.val = `${_string_builder$17.val}${_p$60}`;
  const _p$61 = _string_builder$17.val;
  sb.val = `${sb.val}${_p$61}`;
  const _string_builder$18 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$62 = "    \"burg_ar\": { \"vlf_ms2\": ";
  _string_builder$18.val = `${_string_builder$18.val}${_p$62}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP28ssyy661912moon__cardio6round2(far.vlf_ms2));
  const _p$63 = ", \"lf_ms2\": ";
  _string_builder$18.val = `${_string_builder$18.val}${_p$63}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP28ssyy661912moon__cardio6round2(far.lf_ms2));
  const _p$64 = ", \"hf_ms2\": ";
  _string_builder$18.val = `${_string_builder$18.val}${_p$64}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP28ssyy661912moon__cardio6round2(far.hf_ms2));
  const _p$65 = ", \"lf_hf_ratio\": ";
  _string_builder$18.val = `${_string_builder$18.val}${_p$65}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, _M0FP28ssyy661912moon__cardio6round3(far.lf_hf_ratio));
  const _p$66 = " }\n";
  _string_builder$18.val = `${_string_builder$18.val}${_p$66}`;
  const _p$67 = _string_builder$18.val;
  sb.val = `${sb.val}${_p$67}`;
  const _p$68 = "  },\n";
  sb.val = `${sb.val}${_p$68}`;
  const _p$69 = "  \"nonlinear\": {\n";
  sb.val = `${sb.val}${_p$69}`;
  const _string_builder$19 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$70 = "    \"sd1_ms\": ";
  _string_builder$19.val = `${_string_builder$19.val}${_p$70}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$19, _M0FP28ssyy661912moon__cardio6round2(nl.sd1_ms));
  const _p$71 = ",\n";
  _string_builder$19.val = `${_string_builder$19.val}${_p$71}`;
  const _p$72 = _string_builder$19.val;
  sb.val = `${sb.val}${_p$72}`;
  const _string_builder$20 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$73 = "    \"sd2_ms\": ";
  _string_builder$20.val = `${_string_builder$20.val}${_p$73}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$20, _M0FP28ssyy661912moon__cardio6round2(nl.sd2_ms));
  const _p$74 = ",\n";
  _string_builder$20.val = `${_string_builder$20.val}${_p$74}`;
  const _p$75 = _string_builder$20.val;
  sb.val = `${sb.val}${_p$75}`;
  const _string_builder$21 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$76 = "    \"sample_entropy\": ";
  _string_builder$21.val = `${_string_builder$21.val}${_p$76}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$21, _M0FP28ssyy661912moon__cardio6round3(nl.sample_entropy));
  const _p$77 = ",\n";
  _string_builder$21.val = `${_string_builder$21.val}${_p$77}`;
  const _p$78 = _string_builder$21.val;
  sb.val = `${sb.val}${_p$78}`;
  const _string_builder$22 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$79 = "    \"approx_entropy\": ";
  _string_builder$22.val = `${_string_builder$22.val}${_p$79}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$22, _M0FP28ssyy661912moon__cardio6round3(nl.approx_entropy));
  const _p$80 = ",\n";
  _string_builder$22.val = `${_string_builder$22.val}${_p$80}`;
  const _p$81 = _string_builder$22.val;
  sb.val = `${sb.val}${_p$81}`;
  const _string_builder$23 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$82 = "    \"dfa_alpha1\": ";
  _string_builder$23.val = `${_string_builder$23.val}${_p$82}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$23, _M0FP28ssyy661912moon__cardio6round3(nl.dfa_alpha1));
  const _p$83 = ",\n";
  _string_builder$23.val = `${_string_builder$23.val}${_p$83}`;
  const _p$84 = _string_builder$23.val;
  sb.val = `${sb.val}${_p$84}`;
  const _string_builder$24 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$85 = "    \"dfa_alpha2\": ";
  _string_builder$24.val = `${_string_builder$24.val}${_p$85}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$24, _M0FP28ssyy661912moon__cardio6round3(nl.dfa_alpha2));
  const _p$86 = "\n";
  _string_builder$24.val = `${_string_builder$24.val}${_p$86}`;
  const _p$87 = _string_builder$24.val;
  sb.val = `${sb.val}${_p$87}`;
  const _p$88 = "  }\n";
  sb.val = `${sb.val}${_p$88}`;
  const _p$89 = "}";
  sb.val = `${sb.val}${_p$89}`;
  return sb.val;
}
function _M0FP28ssyy661912moon__cardio28render__report__svgs_2einner(samples, report, strip_duration_sec) {
  const _tmp = report.sampling_freq;
  const _tmp$2 = report.r_peaks;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "ECG Lead II — ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, report.record_name);
  const ecg_svg = _M0FP38ssyy661912moon__cardio3viz31render__ecg__strip__svg_2einner(samples, _tmp, _tmp$2, 0, strip_duration_sec, _string_builder.val, 960, 300);
  const _tmp$3 = report.cleaned_rr.nn_ms;
  const _tmp$4 = report.nonlinear;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "Poincare Plot — ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, report.record_name);
  const poincare_svg = _M0FP38ssyy661912moon__cardio3viz29render__poincare__svg_2einner(_tmp$3, _tmp$4, _string_builder$2.val, 460);
  const _tmp$5 = report.freq_lomb;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "HRV Power Spectral Density — ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, report.record_name);
  const psd_svg = _M0FP38ssyy661912moon__cardio3viz24render__psd__svg_2einner(_tmp$5, _string_builder$3.val, 760, 340);
  return { _0: ecg_svg, _1: poincare_svg, _2: psd_svg };
}
function _M0FP28ssyy661912moon__cardio22render__extended__svgs(report) {
  const _tmp = report.cleaned_rr.nn_ms;
  const _tmp$2 = report.cleaned_rr.rejected_indices;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "NN Tachogram — ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, report.record_name);
  const tachogram_svg = _M0FP38ssyy661912moon__cardio3viz30render__tachogram__svg_2einner(_tmp, _tmp$2, _string_builder.val, 760, 280);
  const _bind = report.morphology;
  let beat_svg;
  if (_bind === undefined) {
    beat_svg = "";
  } else {
    const _Some = _bind;
    const _m = _Some;
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "Beat-Averaged Morphology — ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, report.record_name);
    beat_svg = _M0FP38ssyy661912moon__cardio3viz35render__beat__template__svg_2einner(_m, _string_builder$2.val, 560, 300);
  }
  return { _0: tachogram_svg, _1: beat_svg };
}
function _M0FP38ssyy661912moon__cardio3web14mitbih__preset(id) {
  switch (id) {
    case "100": {
      return new _M0TP38ssyy661912moon__cardio3web12MitBihPreset("MIT-BIH 100 (69M, Normal Sinus + Atrial Premature Contraction)", _M0FP38ssyy661912moon__cardio3web14mitbih__presetN3heaS4771, _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8dat__b64S4772, _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8atr__b64S4773, 60);
    }
    case "101": {
      return new _M0TP38ssyy661912moon__cardio3web12MitBihPreset("MIT-BIH 101 (75F, Normal Sinus Rhythm with Mild ST Depression)", _M0FP38ssyy661912moon__cardio3web14mitbih__presetN3heaS4774, _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8dat__b64S4775, _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8atr__b64S4776, 60);
    }
    case "119": {
      return new _M0TP38ssyy661912moon__cardio3web12MitBihPreset("MIT-BIH 119 (51F, Frequent Wide Ventricular Premature Contractions)", _M0FP38ssyy661912moon__cardio3web14mitbih__presetN3heaS4777, _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8dat__b64S4778, _M0FP38ssyy661912moon__cardio3web14mitbih__presetN8atr__b64S4779, 60);
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP38ssyy661912moon__cardio3web8b64__val(ch) {
  return ch >= 65 && ch <= 90 ? ch - 65 | 0 : ch >= 97 && ch <= 122 ? ch - 71 | 0 : ch >= 48 && ch <= 57 ? ch + 4 | 0 : ch === 43 ? 62 : ch === 47 ? 63 : -1;
}
function _M0FP38ssyy661912moon__cardio3web14decode__base64(src) {
  const vals = new _M0TPB5ArrayGiE([], 0);
  const _bind = src.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = src.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = src.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const c = _decoded_char;
      if (c === 61) {
        _M0MPC15array5Array4pushGiE(vals, -2);
      } else {
        const v = _M0FP38ssyy661912moon__cardio3web8b64__val(c);
        if (v >= 0) {
          _M0MPC15array5Array4pushGiE(vals, v);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPC15array5Array13Array_2einnerGyE((Math.imul(vals.len, 3) | 0) / 4 | 0);
  let i = 0;
  while (true) {
    if ((i + 3 | 0) < vals.len) {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= vals.len) {
        $panic();
      }
      const a = vals.buf[_bind$2];
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= vals.len) {
        $panic();
      }
      const b = vals.buf[_bind$3];
      const _bind$4 = i + 2 | 0;
      if (_bind$4 < 0 || _bind$4 >= vals.len) {
        $panic();
      }
      const c = vals.buf[_bind$4];
      const _bind$5 = i + 3 | 0;
      if (_bind$5 < 0 || _bind$5 >= vals.len) {
        $panic();
      }
      const d = vals.buf[_bind$5];
      _M0MPC15array5Array4pushGyE(out, (a << 2 | b >> 4) & 255);
      if (c >= 0) {
        _M0MPC15array5Array4pushGyE(out, ((b & 15) << 4 | c >> 2) & 255);
        if (d >= 0) {
          _M0MPC15array5Array4pushGyE(out, ((c & 3) << 6 | d) & 255);
        }
      }
      i = i + 4 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len));
}
function _M0FP38ssyy661912moon__cardio3web12escape__json(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          sb.val = `${sb.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          sb.val = `${sb.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          sb.val = `${sb.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          sb.val = `${sb.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          sb.val = `${sb.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio3web11error__json(msg) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":false,\"error\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3web12escape__json(msg));
  const _p$2 = "}";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return _string_builder.val;
}
function _M0FP38ssyy661912moon__cardio3web10format__f2(v) {
  const scaled = _M0MPC16double6Double7to__int(v * 100 + (v >= 0 ? 0.5 : -0.5));
  const neg = scaled < 0;
  const a = neg ? -scaled | 0 : scaled;
  const whole = a / 100 | 0;
  const frac = a % 100 | 0;
  const sign = neg ? "-" : "";
  let f;
  if (frac < 10) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "0";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    f = _string_builder.val;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    f = _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, sign);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
  const _p = ".";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, f);
  return _string_builder.val;
}
function _M0FP38ssyy661912moon__cardio3web21build__response__json(report, ecg_svg, pc_svg, psd_svg, tacho_svg, beat_svg, extra_meta_json) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":true,\"record_name\":";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = _M0FP38ssyy661912moon__cardio3web12escape__json(report.record_name);
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = ",\"report\":";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = _M0MP28ssyy661912moon__cardio12CardioReport16to__json__string(report);
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = ",\"markdown\":";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = _M0FP38ssyy661912moon__cardio3web12escape__json(_M0MP28ssyy661912moon__cardio12CardioReport12to__markdown(report));
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = ",\"svgs\":{\"ecg\":";
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = _M0FP38ssyy661912moon__cardio3web12escape__json(ecg_svg);
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = ",\"beat\":";
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = _M0FP38ssyy661912moon__cardio3web12escape__json(beat_svg);
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = ",\"tachogram\":";
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = _M0FP38ssyy661912moon__cardio3web12escape__json(tacho_svg);
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = ",\"poincare\":";
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = _M0FP38ssyy661912moon__cardio3web12escape__json(pc_svg);
  sb.val = `${sb.val}${_p$14}`;
  const _p$15 = ",\"psd\":";
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = _M0FP38ssyy661912moon__cardio3web12escape__json(psd_svg);
  sb.val = `${sb.val}${_p$16}`;
  const _p$17 = "}";
  sb.val = `${sb.val}${_p$17}`;
  if (!(extra_meta_json === "")) {
    const _p$18 = ",\"meta\":";
    sb.val = `${sb.val}${_p$18}`;
    sb.val = `${sb.val}${extra_meta_json}`;
  }
  const _p$18 = "}";
  sb.val = `${sb.val}${_p$18}`;
  return sb.val;
}
function _M0FP38ssyy661912moon__cardio3web19run__synthetic__web(duration_sec, mean_hr_bpm, lf_amp_ms, hf_amp_ms, baseline_wander_mv, powerline_mv, noise_std_mv) {
  const dur = duration_sec < 15 ? 15 : duration_sec > 300 ? 300 : duration_sec;
  const hr = mean_hr_bpm < 40 ? 40 : mean_hr_bpm > 160 ? 160 : mean_hr_bpm;
  const cfg = _M0MP38ssyy661912moon__cardio5synth12EcgSimConfig15default_2einner(dur, 360, hr, lf_amp_ms, hf_amp_ms, baseline_wander_mv, powerline_mv, noise_std_mv, 20261217n);
  const ecg = _M0FP38ssyy661912moon__cardio5synth13generate__ecg(cfg);
  let _try_err;
  _L: {
    let _bind;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb14encode__record("synthetic_lead_ii", ecg.sampling_freq, new _M0TPB5ArrayGRPB5ArrayGdEE([ecg.samples], 1), _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4836, _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4837, _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4838, new _M0TPB5ArrayGsE(["MLII"], 1), undefined);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _bind = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "WFDB encode error: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(_try_err$2));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    const _hdr = _bind._0;
    const _dat = _bind._1;
    const pl = powerline_mv > 0 ? _M0FP38ssyy661912moon__cardio3web19run__synthetic__webN6constrS4839 : _M0DTPC16option6OptionGdE4None__;
    const _bind$2 = _M0FP28ssyy661912moon__cardio21analyze__wfdb_2einner(_M0MP38ssyy661912moon__cardio4wfdb12RecordHeader15to__hea__string(_hdr), _dat, 0, true, pl);
    let report;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      report = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    let cleaned;
    let _try_err$3;
    _L$3: {
      _L$4: {
        const _bind$3 = _M0FP38ssyy661912moon__cardio3dsp18clean__ecg_2einner(ecg.samples, ecg.sampling_freq, 0.5, 40, pl);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          cleaned = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err$3 = _err._0;
          break _L$4;
        }
        break _L$3;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "ECG filter error: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio3dsp8DspErrorE(_try_err$3));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    const det_eval = _M0FP38ssyy661912moon__cardio3dsp26evaluate__r__peaks_2einner(report.r_peaks, ecg.true_r_peaks, ecg.sampling_freq, 40);
    const _bind$3 = _M0FP28ssyy661912moon__cardio28render__report__svgs_2einner(cleaned, report, 6);
    const _ecg_svg = _bind$3._0;
    const _pc_svg = _bind$3._1;
    const _psd_svg = _bind$3._2;
    const _bind$4 = _M0FP28ssyy661912moon__cardio22render__extended__svgs(report);
    const _tacho_svg = _bind$4._0;
    const _beat_svg = _bind$4._1;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"source\":\"Synthetic Lead II (WFDB Format 212 round-trip)\",\"checksum_verified\":true,\"gt_beats\":";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, ecg.true_r_peaks.len);
    const _p$2 = ",\"tp\":";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, det_eval.true_positives);
    const _p$3 = ",\"fp\":";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, det_eval.false_positives);
    const _p$4 = ",\"fn\":";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, det_eval.false_negatives);
    const _p$5 = ",\"f1_percent\":";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3web10format__f2(det_eval.f1 * 100));
    const _p$6 = ",\"mae_ms\":";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3web10format__f2(det_eval.mean_abs_error_ms));
    const _p$7 = "}";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    const meta = _string_builder.val;
    return _M0FP38ssyy661912moon__cardio3web21build__response__json(report, _ecg_svg, _pc_svg, _psd_svg, _tacho_svg, _beat_svg, meta);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "Analysis error: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP28ssyy661912moon__cardio11CardioErrorE(_try_err));
  return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
}
function _M0FP38ssyy661912moon__cardio3web24run__mitbih__preset__web(record_id) {
  const _bind = _M0FP38ssyy661912moon__cardio3web14mitbih__preset(record_id);
  let preset;
  if (_bind === undefined) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Unknown MIT-BIH preset '";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, record_id);
    const _p$2 = "'. Available: 100, 101, 119.";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
  } else {
    const _Some = _bind;
    preset = _Some;
  }
  const dat_bytes = _M0FP38ssyy661912moon__cardio3web14decode__base64(preset.dat_b64);
  const atr_bytes = _M0FP38ssyy661912moon__cardio3web14decode__base64(preset.atr_b64);
  let _try_err;
  _L: {
    let header;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb13parse__header(preset.hea);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          header = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Header parse error: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(_try_err$2));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    let sig;
    let _try_err$3;
    _L$3: {
      _L$4: {
        const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb23decode__signals_2einner(header, dat_bytes, true);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          sig = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err$3 = _err._0;
          break _L$4;
        }
        break _L$3;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Signal decode error: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(_try_err$3));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    let anns;
    let _try_err$4;
    _L$4: {
      _L$5: {
        const _bind$2 = _M0FP38ssyy661912moon__cardio4wfdb19decode__annotations(atr_bytes);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          anns = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err$4 = _err._0;
          break _L$5;
        }
        break _L$4;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Annotation decode error: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(_try_err$4));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    const gt_beats = _M0FP38ssyy661912moon__cardio4wfdb30extract__beat__samples_2einner(anns, false);
    const normal_beats = _M0FP38ssyy661912moon__cardio4wfdb30extract__beat__samples_2einner(anns, true);
    const ectopic_count = gt_beats.len - normal_beats.len | 0;
    const _bind$2 = _M0FP28ssyy661912moon__cardio27analyze__wfdb__lead_2einner(preset.hea, dat_bytes, "MLII", true, new _M0DTPC16option6OptionGdE4Some(preset.powerline_hz));
    let report;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      report = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    let cleaned;
    let _try_err$5;
    _L$5: {
      _L$6: {
        const _bind$3 = sig.physical;
        if (0 >= _bind$3.len) {
          $panic();
        }
        const _bind$4 = _M0FP38ssyy661912moon__cardio3dsp18clean__ecg_2einner(_bind$3.buf[0], header.sampling_freq, 0.5, 40, new _M0DTPC16option6OptionGdE4Some(preset.powerline_hz));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          cleaned = _ok._0;
        } else {
          const _err = _bind$4;
          _try_err$5 = _err._0;
          break _L$6;
        }
        break _L$5;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Filter error: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio3dsp8DspErrorE(_try_err$5));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    const det_eval = _M0FP38ssyy661912moon__cardio3dsp26evaluate__r__peaks_2einner(report.r_peaks, gt_beats, header.sampling_freq, 100);
    const _bind$3 = _M0FP28ssyy661912moon__cardio28render__report__svgs_2einner(cleaned, report, 10);
    const _ecg_svg = _bind$3._0;
    const _pc_svg = _bind$3._1;
    const _psd_svg = _bind$3._2;
    const _bind$4 = _M0FP28ssyy661912moon__cardio22render__extended__svgs(report);
    const _tacho_svg = _bind$4._0;
    const _beat_svg = _bind$4._1;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"source\":";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3web12escape__json(preset.label));
    const _p$2 = ",\"checksum_verified\":true,\"gt_beats\":";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, gt_beats.len);
    const _p$3 = ",\"ectopic_beats\":";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, ectopic_count);
    const _p$4 = ",\"tp\":";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, det_eval.true_positives);
    const _p$5 = ",\"fp\":";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, det_eval.false_positives);
    const _p$6 = ",\"fn\":";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, det_eval.false_negatives);
    const _p$7 = ",\"f1_percent\":";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3web10format__f2(det_eval.f1 * 100));
    const _p$8 = ",\"mae_ms\":";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP38ssyy661912moon__cardio3web10format__f2(det_eval.mean_abs_error_ms));
    const _p$9 = "}";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    const meta = _string_builder.val;
    return _M0FP38ssyy661912moon__cardio3web21build__response__json(report, _ecg_svg, _pc_svg, _psd_svg, _tacho_svg, _beat_svg, meta);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "MIT-BIH analysis error: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP28ssyy661912moon__cardio11CardioErrorE(_try_err));
  return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
}
function _M0FP38ssyy661912moon__cardio3web18analyze__wfdb__web(hea_text, dat_b64, lead_name, powerline_hz) {
  const dat_bytes = _M0FP38ssyy661912moon__cardio3web14decode__base64(dat_b64);
  const pl = powerline_hz > 0 ? new _M0DTPC16option6OptionGdE4Some(powerline_hz) : _M0DTPC16option6OptionGdE4None__;
  let _try_err;
  _L: {
    let header;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind = _M0FP38ssyy661912moon__cardio4wfdb13parse__header(hea_text);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          header = _ok._0;
        } else {
          const _err = _bind;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Invalid WFDB .hea header: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(_try_err$2));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    let ch_idx;
    const _p = _M0MPC16string10StringView4trim(new _M0TPC16string10StringView(lead_name, 0, lead_name.length), undefined);
    if ((_p.end - _p.start | 0) === 0) {
      ch_idx = 0;
    } else {
      const _bind = _M0MP38ssyy661912moon__cardio4wfdb12RecordHeader13find__channel(header, lead_name);
      if (_bind === undefined) {
        ch_idx = 0;
      } else {
        const _Some = _bind;
        ch_idx = _Some;
      }
    }
    let sig;
    let csum_ok;
    _L$3: {
      let _try_err$3;
      _L$4: {
        const _bind = _M0FP38ssyy661912moon__cardio4wfdb23decode__signals_2einner(header, dat_bytes, true);
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          const _err = _bind;
          _try_err$3 = _err._0;
          break _L$4;
        }
        sig = _tmp;
        csum_ok = true;
        break _L$3;
      }
      if (_try_err$3.$tag === 6) {
        let _tmp;
        let _try_err$4;
        _L$5: {
          _L$6: {
            const _bind = _M0FP38ssyy661912moon__cardio4wfdb23decode__signals_2einner(header, dat_bytes, false);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _tmp = _ok._0;
            } else {
              const _err = _bind;
              _try_err$4 = _err._0;
              break _L$6;
            }
            break _L$5;
          }
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "WFDB decode failed: ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(_try_err$4));
          return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
        }
        sig = _tmp;
        csum_ok = false;
        break _L$3;
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "WFDB decode failed: ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio4wfdb9WfdbErrorE(_try_err$3));
        return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
      }
    }
    if (ch_idx < 0 || ch_idx >= sig.physical.len) {
      return _M0FP38ssyy661912moon__cardio3web11error__json("Channel index out of range");
    }
    const _bind = sig.physical;
    if (ch_idx < 0 || ch_idx >= _bind.len) {
      $panic();
    }
    const raw_sig = _bind.buf[ch_idx];
    const _bind$2 = _M0FP28ssyy661912moon__cardio20analyze__ecg_2einner(raw_sig, header.sampling_freq, header.record_name, pl);
    let report;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      report = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    let cleaned;
    let _try_err$3;
    _L$4: {
      _L$5: {
        const _bind$3 = _M0FP38ssyy661912moon__cardio3dsp18clean__ecg_2einner(raw_sig, header.sampling_freq, 0.5, 40, pl);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          cleaned = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err$3 = _err._0;
          break _L$5;
        }
        break _L$4;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "Filter failed: ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP38ssyy661912moon__cardio3dsp8DspErrorE(_try_err$3));
      return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
    }
    const strip_dur = report.duration_sec < 10 ? report.duration_sec : 10;
    const _bind$3 = _M0FP28ssyy661912moon__cardio28render__report__svgs_2einner(cleaned, report, strip_dur);
    const _ecg_svg = _bind$3._0;
    const _pc_svg = _bind$3._1;
    const _psd_svg = _bind$3._2;
    const _bind$4 = _M0FP28ssyy661912moon__cardio22render__extended__svgs(report);
    const _tacho_svg = _bind$4._0;
    const _beat_svg = _bind$4._1;
    let lead_desc;
    if (ch_idx < header.signals.len) {
      const _bind$5 = header.signals;
      if (ch_idx < 0 || ch_idx >= _bind$5.len) {
        $panic();
      }
      lead_desc = _bind$5.buf[ch_idx].description;
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "CH";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, ch_idx);
      lead_desc = _string_builder.val;
    }
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "{\"source\":\"Uploaded WFDB (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, header.record_name);
    const _p$3 = ", lead ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, lead_desc);
    const _p$4 = ")\",\"checksum_verified\":";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGbE(_string_builder, csum_ok);
    const _p$5 = "}";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    const meta = _string_builder.val;
    return _M0FP38ssyy661912moon__cardio3web21build__response__json(report, _ecg_svg, _pc_svg, _psd_svg, _tacho_svg, _beat_svg, meta);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "WFDB analysis error: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP28ssyy661912moon__cardio11CardioErrorE(_try_err));
  return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
}
function _M0FP38ssyy661912moon__cardio3web17parse__rr__tokensN5flushS4962(_env) {
  const raw_vals = _env._1;
  const tok = _env._0;
  if (!(tok.val === "")) {
    const s = tok.val;
    tok.val = "";
    let parsed;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FPC28internal7strconv13parse__double(new _M0TPC16string10StringView(s, 0, s.length));
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        parsed = new _M0DTPC16option6OptionGdE4Some(_tmp);
        break _L;
      }
      parsed = _M0DTPC16option6OptionGdE4None__;
    }
    if (parsed.$tag === 1) {
      const _Some = parsed;
      const _v = _Some._0;
      if (_v > 0 && !(_v !== _v)) {
        _M0MPC15array5Array4pushGdE(raw_vals, _v);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0FP38ssyy661912moon__cardio3web17parse__rr__tokens(text) {
  const raw_vals = new _M0TPB5ArrayGdE([], 0);
  const tok = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _env = { _0: tok, _1: raw_vals };
  const _it = _M0MPC16string10StringView5split(new _M0TPC16string10StringView(text, 0, text.length), _M0FP38ssyy661912moon__cardio3web17parse__rr__tokensN6recordS4963);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _raw_line = _Some;
      const line = _M0MPC16string10StringView4trim(_raw_line, undefined);
      if ((line.end - line.start | 0) === 0 || _M0MPC16string10StringView11has__prefix(line, _M0FP38ssyy661912moon__cardio3web17parse__rr__tokensN6recordS4964)) {
        continue;
      }
      const _bind$2 = line.str;
      const _bind$3 = line.start;
      const _bind$4 = line.end;
      let _tmp = _bind$3;
      while (true) {
        const _string_index = _tmp;
        if (_string_index < _bind$4) {
          let _decoded_next_string_index;
          let _decoded_char;
          _L: {
            const _bind$5 = _bind$2.charCodeAt(_string_index);
            if (_bind$5 >= 55296 && _bind$5 <= 56319 && (_string_index + 1 | 0) < _bind$4) {
              const _bind$6 = _bind$2.charCodeAt(_string_index + 1 | 0);
              if (_bind$6 >= 56320 && _bind$6 <= 57343) {
                const _tmp$2 = _string_index + 2 | 0;
                const _p = (((Math.imul(_bind$5 - 55296 | 0, 1024) | 0) + _bind$6 | 0) - 56320 | 0) + 65536 | 0;
                _decoded_next_string_index = _tmp$2;
                _decoded_char = _p;
                break _L;
              } else {
                const _tmp$2 = _string_index + 1 | 0;
                const _p = _bind$5;
                _decoded_next_string_index = _tmp$2;
                _decoded_char = _p;
                break _L;
              }
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$5;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          }
          if (_decoded_char === 44 || (_decoded_char === 59 || (_decoded_char === 32 || (_decoded_char === 9 || _decoded_char === 13)))) {
            _M0FP38ssyy661912moon__cardio3web17parse__rr__tokensN5flushS4962(_env);
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(tok, _decoded_char);
          }
          _tmp = _decoded_next_string_index;
          continue;
        } else {
          break;
        }
      }
      _M0FP38ssyy661912moon__cardio3web17parse__rr__tokensN5flushS4962(_env);
      continue;
    }
  }
  if (raw_vals.len === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const sorted = _M0MPC15array5Array4copyGdE(raw_vals);
  _M0MPC15array5Array4sortGdE(sorted);
  const _bind = sorted.len / 2 | 0;
  if (_bind < 0 || _bind >= sorted.len) {
    $panic();
  }
  const med = sorted.buf[_bind];
  if (med > 0.1 && med < 10) {
    const _p = raw_vals.len;
    if (_p <= 0) {
      return new _M0TPB5ArrayGdE([], 0);
    } else {
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p);
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          if (_p$3 < 0 || _p$3 >= raw_vals.len) {
            $panic();
          }
          const _p$4 = raw_vals.buf[_p$3] * 1000;
          _p$2.buf[_p$3] = _p$4;
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p$2;
    }
  } else {
    return raw_vals;
  }
}
function _M0FP38ssyy661912moon__cardio3web22analyze__rr__text__web(rr_text, record_name) {
  const rrs = _M0FP38ssyy661912moon__cardio3web17parse__rr__tokens(rr_text);
  if (rrs.len < 8) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "At least 8 positive RR intervals are required (found ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, rrs.len);
    const _p$2 = ").";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
  }
  let name;
  const _p = _M0MPC16string10StringView4trim(new _M0TPC16string10StringView(record_name, 0, record_name.length), undefined);
  if ((_p.end - _p.start | 0) === 0) {
    name = "pasted_rr";
  } else {
    name = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(record_name, 0, record_name.length), undefined));
  }
  let _try_err;
  _L: {
    const _bind = _M0FP28ssyy661912moon__cardio19analyze__rr_2einner(rrs, name, true);
    let report;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      report = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0FP28ssyy661912moon__cardio28render__report__svgs_2einner(new _M0TPB5ArrayGdE([], 0), report, 6);
    const _pc_svg = _bind$2._1;
    const _psd_svg = _bind$2._2;
    const _bind$3 = _M0FP28ssyy661912moon__cardio22render__extended__svgs(report);
    const _tacho_svg = _bind$3._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "{\"source\":\"RR Interval Text / CSV (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, rrs.len);
    const _p$3 = " beats)\"}";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    const meta = _string_builder.val;
    return _M0FP38ssyy661912moon__cardio3web21build__response__json(report, "", _pc_svg, _psd_svg, _tacho_svg, "", meta);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "RR analysis error: ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGuE(_string_builder, _M0FPC15debug5debugGRP28ssyy661912moon__cardio11CardioErrorE(_try_err));
  return _M0FP38ssyy661912moon__cardio3web11error__json(_string_builder.val);
}
export { _M0FP38ssyy661912moon__cardio3web19run__synthetic__web as run_synthetic_web, _M0FP38ssyy661912moon__cardio3web24run__mitbih__preset__web as run_mitbih_preset_web, _M0FP38ssyy661912moon__cardio3web18analyze__wfdb__web as analyze_wfdb_web, _M0FP38ssyy661912moon__cardio3web22analyze__rr__text__web as analyze_rr_text_web }
