require 'json'

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

Pod::Spec.new do |s|
  s.name = 'EverykitUI'
  s.version = package['version']
  s.summary = package['description']
  s.homepage = package['homepage']
  s.license = package['license']
  s.author = package['author']
  s.source = { :git => package['repository']['url'].delete_prefix('git+'), :tag => "v#{s.version}" }

  # Nothing in it is for visionOS, but the pod is linked into every app.
  s.platforms = { :ios => '15.1', :tvos => '15.1', :osx => '11.0', :visionos => '1.0' }
  s.swift_version = '6.0'
  s.source_files = 'ios/**/*.{h,m,mm,swift}'

  install_modules_dependencies(s)
end
