import { expect, test } from 'vitest';

test('compare with OpenCV (nearest, larger)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    xFactor: 10,
    yFactor: 10,
    interpolationType: 'nearest',
  });

  expect(resized).toMatchImage('opencv/test_resize_nearest_larger.png');
});

test('compare with OpenCV (nearest, same size)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    xFactor: 1,
    interpolationType: 'nearest',
  });

  expect(resized).toMatchImage('opencv/test_resize_nearest_same.png');
});

test('compare with OpenCV (nearest, smaller)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    width: 5,
    height: 6,
    interpolationType: 'nearest',
  });

  expect(resized).toMatchImage('opencv/test_resize_nearest_smaller.png');
});

test('compare with OpenCV (bilinear, larger)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    xFactor: 10,
    yFactor: 10,
  });

  // OpenCV INTER_LINEAR uses 11-bit fixed-point weights, causing +/-1 rounding vs float64.
  expect(resized).toMatchImage('opencv/test_resize_bilinear_larger.png', {
    error: 1,
  });
});

test('compare with OpenCV (bilinear, same)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    xFactor: 1,
  });

  expect(resized).toMatchImage('opencv/test_resize_bilinear_same.png');
});

test('compare with OpenCV (bilinear, smaller)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    width: 5,
    height: 6,
  });

  expect(resized).toMatchImage('opencv/test_resize_bilinear_smaller.png');
});

test('compare with OpenCV (bicubic, larger)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    xFactor: 10,
    yFactor: 10,
    interpolationType: 'bicubic',
  });

  // OpenCV INTER_CUBIC uses a=-0.75 while image-js uses Catmull-Rom (a=-0.5).
  expect(resized).toMatchImage('opencv/test_resize_bicubic_larger.png', {
    error: 13,
  });
});

test('compare with OpenCV (bicubic, same)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    xFactor: 1,
    interpolationType: 'bicubic',
  });

  expect(resized).toMatchImage('opencv/test_resize_bicubic_same.png');
});

test('compare with OpenCV (bicubic, smaller)', async () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    width: 5,
    height: 6,
    interpolationType: 'bicubic',
  });

  // OpenCV INTER_CUBIC uses a=-0.75 while image-js uses Catmull-Rom (a=-0.5).
  expect(resized).toMatchImage('opencv/test_resize_bicubic_smaller.png', {
    error: 10,
  });
});

test('result should have correct dimensions', () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    xFactor: 10,
    yFactor: 10,
  });

  expect(resized.width).toBe(10 * img.width);
  expect(resized.height).toBe(10 * img.height);
});

test('resize to given width and height', () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({
    width: 300,
    height: 100,
  });

  expect(resized.width).toBe(300);
  expect(resized.height).toBe(100);
});

test('aspect ratio not preserved', () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({ preserveAspectRatio: false, height: 50 });

  expect(resized.width).toBe(img.width);
  expect(resized.height).toBe(50);
});

test('xFactor = 2', () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({ xFactor: 2 });

  expect(resized.width).toBe(2 * img.width);
  expect(resized.height).toBe(2 * img.height);
});

test('yFactor = 2', () => {
  const img = testUtils.load('opencv/test.png');

  const resized = img.resize({ yFactor: 2 });

  expect(resized.width).toBe(2 * img.width);
  expect(resized.height).toBe(2 * img.height);
});

test('should throw no parameter', () => {
  const img = testUtils.load('opencv/test.png');

  expect(() => {
    img.resize({});
  }).toThrow(
    'at least one of the width, height, xFactor or yFactor options must be passed',
  );
});

test('should throw factor and size used at the same time', () => {
  const img = testUtils.load('opencv/test.png');

  expect(() => {
    img.resize({ yFactor: 2, height: 50 });
  }).toThrow('factor and size cannot be passed together');
});
