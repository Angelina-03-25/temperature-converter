
const VALID_SCALES = ['celsius', 'fahrenheit', 'kelvin'];


function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

function fahrenheitToCelsius(f) {
  return ((f - 32) * 5) / 9;
}

function celsiusToKelvin(c) {
  return c + 273.15;
}

function kelvinToCelsius(k) {
  return k - 273.15;
}

function convertTemperature(value, from, to) {
  if (from === to) return value;


  let celsius;
  if (from === 'celsius') {
    celsius = value;
  } else if (from === 'fahrenheit') {
    celsius = fahrenheitToCelsius(value);
  } else if (from === 'kelvin') {
    celsius = kelvinToCelsius(value);
  } else {
    throw new Error('Недопустимая исходная шкала');
  }

  if (to === 'celsius') {
    return celsius;
  } else if (to === 'fahrenheit') {
    return celsiusToFahrenheit(celsius);
  } else if (to === 'kelvin') {
    return celsiusToKelvin(celsius);
  } else {
    throw new Error('Недопустимая целевая шкала');
  }
}

function handleConversion(req, res, value, from, to) {

  if (!VALID_SCALES.includes(from) || !VALID_SCALES.includes(to)) {
    return res.status(400).json({
      error: 'Поддерживаются только: celsius, fahrenheit, kelvin',
    });
  }

  if (typeof value !== 'number' || isNaN(value)) {
    return res.status(400).json({ error: 'Значение должно быть числом' });
  }

  try {
    const result = convertTemperature(value, from, to);
    res.json({
      original: { value, scale: from },
      converted: { value: parseFloat(result.toFixed(2)), scale: to },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.convertFromParams = (req, res) => {
  const { value, from, to } = req.params;
  const numericValue = parseFloat(value);
  handleConversion(req, res, numericValue, from.toLowerCase(), to.toLowerCase());
};


exports.convertFromQuery = (req, res) => {
  const { value, from, to } = req.query;
  const numericValue = parseFloat(value);
  handleConversion(req, res, numericValue, from?.toLowerCase(), to?.toLowerCase());
};


exports.convertFromBody = (req, res) => {
  const { value, from, to } = req.body;
  handleConversion(req, res, value, from?.toLowerCase(), to?.toLowerCase());
};