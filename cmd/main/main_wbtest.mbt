///|
test "CLI help and version flags" {
  match run_cli(["moon_cardio", "--help"]) {
    Ok(out) => {
      assert_true(out.contains("--scenario"))
      assert_true(out.contains("--rr"))
    }
    Err(e) => fail(e)
  }
  match run_cli(["moon_cardio", "--version"]) {
    Ok(out) => assert_true(out.contains("0.1.1"))
    Err(e) => fail(e)
  }
}

///|
test "CLI default resting demo produces Markdown, JSON, and 5 SVGs" {
  match run_cli(["moon_cardio"]) {
    Ok(md) => {
      assert_true(md.contains("demo_mitbih_212"))
      assert_true(md.contains("RMSSD"))
    }
    Err(e) => fail(e)
  }
  match run_cli(["moon_cardio", "--json"]) {
    Ok(js) => {
      assert_true(js.contains("\"record_name\": \"demo_mitbih_212\""))
      assert_true(js.contains("\"sdnn_ms\""))
    }
    Err(e) => fail(e)
  }
  for
    flag in [
      "--ecg-svg", "--poincare-svg", "--psd-svg", "--tachogram-svg", "--beat-svg",
    ] {
    match run_cli(["moon_cardio", flag]) {
      Ok(svg) => assert_true(svg.contains("<svg"))
      Err(e) => fail(e)
    }
  }
}

///|
test "CLI scenarios (stress, athletic, noisy) and custom RR CSV mode" {
  match run_cli(["moon_cardio", "--scenario", "stress", "--json"]) {
    Ok(js) => assert_true(js.contains("sim_stress_94bpm"))
    Err(e) => fail(e)
  }
  match run_cli(["moon_cardio", "--scenario", "athletic", "--markdown"]) {
    Ok(md) => assert_true(md.contains("sim_athletic_54bpm"))
    Err(e) => fail(e)
  }
  match run_cli(["moon_cardio", "--scenario", "noisy", "--json"]) {
    Ok(js) => assert_true(js.contains("sim_noisy_artifact"))
    Err(e) => fail(e)
  }
  let rr_csv = "timestamp_s,rr_ms\n0.8,812\n1.6,825\n2.4,840\n3.2,818\n4.0,795\n4.8,780\n5.6,792\n6.4,815\n7.2,838\n8.0,855\n8.8,848\n9.6,820\n10.4,790\n11.2,775\n12.0,788\n12.8,810"
  match run_cli(["moon_cardio", "--rr", rr_csv, "--json"]) {
    Ok(js) => assert_true(js.contains("\"record_name\": \"cli_rr_input\""))
    Err(e) => fail(e)
  }
  match run_cli(["moon_cardio", "--rr", rr_csv, "--poincare-svg"]) {
    Ok(svg) => assert_true(svg.contains("<svg"))
    Err(e) => fail(e)
  }
  match run_cli(["moon_cardio", "--rr", rr_csv, "--ecg-svg"]) {
    Ok(_) => fail("expected error for --ecg-svg with --rr")
    Err(msg) => assert_true(msg.contains("requires an ECG waveform"))
  }
  match run_cli(["moon_cardio", "--unknown-flag"]) {
    Ok(_) => fail("expected unknown flag error")
    Err(msg) => assert_true(msg.contains("unknown option"))
  }
}
